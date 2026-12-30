using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Mvc.ApplicationParts;
using Microsoft.AspNetCore.ResponseCompression;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Serilog;
using Serilog.Extensions.Logging;
using System;
using System.Linq;
using System.Threading;

// WebApplicationBuilder is the factory for our web application
WebApplicationBuilder webApplicationBuilder = WebApplication.CreateBuilder(args);

// File log: under IIS the console output of ILogger is discarded (web.config keeps stdoutLogEnabled
// off), so the application's ILogger output also goes to the daily file of DiGi.Serilog, logs\log-yyyyMMdd.txt
// beside the application - the same log the GIS Web API writes. The IIS application pool identity needs
// write access to that folder. Framework categories are kept at warnings, or every request would be logged;
// the rules name the Serilog provider because AddSerilog registers a provider-specific rule letting every
// category through, which outranks a rule that names no provider.
Serilog.Core.Logger? logger = DiGi.Serilog.Settings.LoggerManager.GetLogger(typeof(Program).Assembly);
if (logger is not null)
{
    webApplicationBuilder.Logging.AddSerilog(logger);
    webApplicationBuilder.Logging.AddFilter<SerilogLoggerProvider>("Microsoft", LogLevel.Warning);
    webApplicationBuilder.Logging.AddFilter<SerilogLoggerProvider>("System", LogLevel.Warning);
}

string corsPolicyName = "DiGi_Origins";

webApplicationBuilder.Services.AddCors(options =>
{
    options.AddPolicy(name: corsPolicyName,
        policy =>
        {
            policy.WithOrigins("https://gis.digiproject.uk", "https://www.gis.digiproject.uk")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// 1. Add services to the container (Dependency Injection)

// Register IHttpClientFactory to allow server-side API calls
webApplicationBuilder.Services.AddHttpClient();

// Every call to the GIS Web API names the visitor it is made for, so the service counts use per visitor and not as one
// caller for the whole site (DiGi-Organization/DiGi.GIS.WebAPI#117).
DiGi.GIS.WebAPI.UI.Modify.AddClientAddressHandler(webApplicationBuilder.Services);

// Sign-in (DiGi.WebAPI.UI#6): the relay of DiGi.User.WebAPI.UI - /login, user/login, user/me, user/session,
// user/session/refresh, user/logout - with this host's own host-only HttpOnly cookie. Its UserController is found as an
// application part of the referenced assembly; this registers the HTTP client it relays through.
await DiGi.User.WebAPI.UI.Modify.InitializeAsync(webApplicationBuilder.Services);

// The settings tabs this host offers (D50): all three of them, so no settings tab answers 404 here and the
// Profile menu shows exactly Account, Integrations and Nodes.
webApplicationBuilder.Services.Configure<DiGi.User.WebAPI.UI.Classes.UserWebAPIUIOptions>(userWebAPIUIOptions => userWebAPIUIOptions.SettingsTabs =
[
    DiGi.User.WebAPI.UI.Constants.SettingsTab.Account,
    DiGi.User.WebAPI.UI.Constants.SettingsTab.Integrations,
    DiGi.User.WebAPI.UI.Constants.SettingsTab.Nodes
]);

// Show on map of the Nodes tab opens the results map of this site (DiGi.GIS.WebAPI.UI#105).
webApplicationBuilder.Services.Configure<DiGi.User.WebAPI.UI.Classes.UserWebAPIUIOptions>(userWebAPIUIOptions => userWebAPIUIOptions.ResultsMapUrl = "~/nodes/map");

// One gate for every solar radiation solve on this host: a solve already uses every core, so solves
// queue instead of running side by side (DiGi-Organization/DiGi.Solar#7). Keyed, so that nothing else
// resolving a SemaphoreSlim receives it; the background jobs (issue #60) share it with the requests.
webApplicationBuilder.Services.AddKeyedSingleton(DiGi.GIS.WebAPI.UI.Constants.Default.SolarSolveGateKey, new SemaphoreSlim(DiGi.GIS.WebAPI.UI.Constants.Default.SolarConcurrentSolveCount, DiGi.GIS.WebAPI.UI.Constants.Default.SolarConcurrentSolveCount));

// Background solar radiation jobs for buildings above the synchronous limits (issue #60): the in-memory
// queue, read by the solar routes, and its single consumer. Jobs are lost when the application restarts.
webApplicationBuilder.Services.AddSingleton(TimeProvider.System);
webApplicationBuilder.Services.AddSingleton<DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue>();
webApplicationBuilder.Services.AddHostedService<DiGi.GIS.WebAPI.UI.HostedServices.SolarJobHostedService>();

// AI assistant (DiGi.GIS.WebAPI.UI#88): the reusable chat endpoints of DiGi.Harness.WebAPI (harness/harnesschat),
// configured by Harness.json - committed disabled in files/, the real one with the provider keys in user files/ - and
// the GIS side of it: the signed-in user, the GIS Web API tools bound to that user's token, and the GIS prompt.
// The chat streams text/event-stream, which stays out of the response compression MIME types below on purpose:
// a compressing stream would buffer the events.
await DiGi.Harness.WebAPI.Modify.InitializeAsync(webApplicationBuilder.Services);
webApplicationBuilder.Services.AddSingleton<DiGi.Harness.WebAPI.Interfaces.IHarnessHost, DiGi.GIS.WebAPI.UI.Classes.GISHarnessHost>();

// Compress streamed binary glTF payloads (their JSON chunk with object properties compresses very well).
webApplicationBuilder.Services.AddResponseCompression(responseCompressionOptions =>
{
    responseCompressionOptions.EnableForHttps = true;
    responseCompressionOptions.MimeTypes = ResponseCompressionDefaults.MimeTypes.Concat(["model/gltf-binary"]);
});

// We use AddControllersWithViews because you want to display HTML pages (.cshtml)
// DiGi.Communication.WebAPI is referenced for its GIS agnostic propagation calculation result types
// only. It is an extension assembly hosted by api.digiproject.uk, so MVC discovering it as an
// application part would publish its controllers here too (verified against the placeholder endpoint
// it used to carry). It holds no controller today, which makes the removal below a no-op - it is kept
// deliberately: any endpoint that assembly gains belongs to the deployed Web API, not to this UI, and
// without the removal it would silently start answering here as well.
webApplicationBuilder.Services.AddControllersWithViews().ConfigureApplicationPartManager(applicationPartManager =>
{
    ApplicationPart? applicationPart = applicationPartManager.ApplicationParts.FirstOrDefault(x => x.Name == "DiGi.Communication.WebAPI");
    if (applicationPart is not null)
    {
        applicationPartManager.ApplicationParts.Remove(applicationPart);
    }
});

// Register all IGLTFNodeConverter implementations with the generic DiGi.GLTF engine (plugin
// pattern): the shared DiGi.GLTF.Analytical assembly owns the DiGi.Analytical converters
// (BuildingModel, UrbanModel, IComponent). Adding support for a new domain type only requires
// adding a new converter class - no other code changes.
DiGi.GLTF.Analytical.Modify.Register();
DiGi.GLTF.Modify.Register(typeof(Program).Assembly);

// Build the application
WebApplication webApplication = webApplicationBuilder.Build();

// 2. Configure the HTTP request pipeline (Middleware)
if (!webApplication.Environment.IsDevelopment())
{
    // Production error handling
    webApplication.UseExceptionHandler("/Home/Error");
    webApplication.UseHsts();
}

webApplication.UseHttpsRedirection();
webApplication.UseResponseCompression();
webApplication.UseStaticFiles(); // Required to serve CSS, JS, and Images from wwwroot
webApplication.UseRouting();
webApplication.UseCors(corsPolicyName);
webApplication.UseAuthorization();

// 3. Map your controllers using Attribute Routing
webApplication.MapControllers();

webApplication.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto
});

// Start the application
webApplication.Run();