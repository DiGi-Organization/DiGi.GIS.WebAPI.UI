using DiGi.GIS.WebAPI.UI.Classes;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace DiGi.GIS.WebAPI.UI
{
    public static partial class Modify
    {
        /// <summary>
        /// Registers <see cref="ClientAddressHandler"/> on the default HTTP client, the one this host's controllers and AI assistant call the GIS Web API with. Named clients, such as the sign-in relay's, are left as they are.
        /// </summary>
        /// <param name="serviceCollection">The services of the host.</param>
        /// <returns>The same services, for chaining.</returns>
        public static IServiceCollection AddClientAddressHandler(this IServiceCollection serviceCollection)
        {
            serviceCollection.AddHttpContextAccessor();
            serviceCollection.AddTransient<ClientAddressHandler>();
            serviceCollection.AddHttpClient(Options.DefaultName).AddHttpMessageHandler<ClientAddressHandler>();

            return serviceCollection;
        }
    }
}
