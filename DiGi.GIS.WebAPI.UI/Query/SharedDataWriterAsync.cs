using Microsoft.AspNetCore.Http;
using System;
using System.Net.Http;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace DiGi.GIS.WebAPI.UI
{
    public static partial class Query
    {
        /// <summary>
        /// Reads whether the signed-in visitor's account may write shared data (the <c>user/shareddatawriter</c> route of the user Web API, which shares its host with this one), so a result that account may not store is never sent to be stored.
        /// <para>Denies by default: no client, no token, a refusal (401 for an expired session), an answer that is not 200, a body that does not say true and a service that answers nothing at all each answer false - a failure of the route is treated as "may not write", which is the rule the route itself answers with. The value is read per request and never cached (DiGi.GIS.WebAPI.UI#104).</para>
        /// </summary>
        /// <param name="httpClient">The HTTP client; the request is sent to <see cref="Constants.Default.SharedDataWriterUri"/> as <c>Authorization: Bearer</c>.</param>
        /// <param name="tokenString">The visitor's bearer token (<see cref="Constants.Default.UserTokenCookieName"/>).</param>
        /// <param name="cancellationToken">The <see cref="CancellationToken"/> to observe for cancellation requests.</param>
        /// <returns>A task whose result is true only when the route answered that the account may write shared data.</returns>
        public static async Task<bool> SharedDataWriterAsync(this HttpClient? httpClient, string? tokenString, CancellationToken cancellationToken = default)
        {
            if (httpClient is null || string.IsNullOrWhiteSpace(tokenString))
            {
                return false;
            }

            Classes.WebAPIResponse? webAPIResponse = await httpClient.ResponseAsync(HttpMethod.Get, Constants.Default.SharedDataWriterUri, tokenString, cancellationToken);
            if (webAPIResponse is null || webAPIResponse.StatusCode != StatusCodes.Status200OK || string.IsNullOrWhiteSpace(webAPIResponse.Json))
            {
                return false;
            }

            try
            {
                using JsonDocument jsonDocument = JsonDocument.Parse(webAPIResponse.Json);
                if (jsonDocument.RootElement.ValueKind != JsonValueKind.Object)
                {
                    return false;
                }

                foreach (JsonProperty jsonProperty in jsonDocument.RootElement.EnumerateObject())
                {
                    if (string.Equals(jsonProperty.Name, "SharedDataWriter", StringComparison.OrdinalIgnoreCase))
                    {
                        return jsonProperty.Value.ValueKind == JsonValueKind.True;
                    }
                }

                return false;
            }
            catch (JsonException)
            {
                return false;
            }
        }
    }
}
