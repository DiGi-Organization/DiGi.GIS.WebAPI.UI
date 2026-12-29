using Microsoft.AspNetCore.Http;
using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

namespace DiGi.GIS.WebAPI.UI.Classes
{
    /// <summary>
    /// Names the visitor's address on every call this host makes to the GIS Web API on their behalf, in <c>X-DiGi-Client-IP</c>, so the service counts use per visitor instead of one caller for the whole site (DiGi-Organization/DiGi.GIS.WebAPI#117). The service reads the header only from the web servers it lists as trusted relays.
    /// <para>The header is added only to a request for a <c>gis/</c> route of the GIS Web API, so a visitor's address goes nowhere else. A value already on the request is replaced, and a call made outside a visitor's request names nobody.</para>
    /// <para>The address is resolved by the same rule the sign-in relay uses (<see cref="DiGi.User.WebAPI.UI.Query.ClientAddress"/>): no header the browser can choose is passed on.</para>
    /// </summary>
    public class ClientAddressHandler : DelegatingHandler
    {
        private static readonly System.Uri uri_GISWebAPI = new(Constants.Default.GISWebAPIUri);

        private readonly IHttpContextAccessor httpContextAccessor;

        /// <summary>
        /// Initializes a new instance of the <see cref="ClientAddressHandler"/> class.
        /// </summary>
        /// <param name="httpContextAccessor">The accessor of the visitor's request being served.</param>
        public ClientAddressHandler(IHttpContextAccessor httpContextAccessor)
        {
            this.httpContextAccessor = httpContextAccessor;
        }

        /// <summary>
        /// Sends the request, naming the visitor's address when it goes to the GIS Web API.
        /// </summary>
        /// <param name="request">The outgoing request.</param>
        /// <param name="cancellationToken">A cancellation token that can be used by the caller to cancel the asynchronous operation.</param>
        /// <returns>The response of the service.</returns>
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            System.Uri? uri = request.RequestUri;
            if (uri is not null && uri.IsAbsoluteUri && Uri.Compare(uri, uri_GISWebAPI, UriComponents.SchemeAndServer, UriFormat.Unescaped, StringComparison.OrdinalIgnoreCase) == 0 && uri.AbsolutePath.StartsWith("/gis/", StringComparison.OrdinalIgnoreCase))
            {
                request.Headers.Remove(DiGi.User.WebAPI.UI.Constants.Default.ClientAddressHeaderName);

                string? clientAddress = DiGi.User.WebAPI.UI.Query.ClientAddress(httpContextAccessor.HttpContext);
                if (clientAddress is not null)
                {
                    request.Headers.TryAddWithoutValidation(DiGi.User.WebAPI.UI.Constants.Default.ClientAddressHeaderName, clientAddress);
                }
            }

            return base.SendAsync(request, cancellationToken);
        }
    }
}
