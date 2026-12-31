using DiGi.GIS.WebAPI.UI.ViewModels;
using DiGi.WebAPI.Classes;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

namespace DiGi.GIS.WebAPI.UI.Controllers
{
    /// <summary>
    /// Provides the results map of a DiGi Node workflow (DiGi.GIS.WebAPI.UI#105): every building of its county parts as a dot coloured by a value the workflow calculated, a table of the same values, and the overview of out-of-date results.
    /// <para>The workflow, its values and the overview are read by the page's script from the <c>user/nodes</c> relay routes of this host, with the visitor's own session: nothing of them passes through this controller.</para>
    /// </summary>
    [Route("nodes/map")]
    public class NodesMapController : Controller
    {
        private readonly IHttpClientFactory httpClientFactory;

        /// <summary>
        /// Initializes a new instance of the <see cref="NodesMapController"/> class.
        /// </summary>
        /// <param name="httpClientFactory">The factory of the clients the area lookup reads with.</param>
        public NodesMapController(IHttpClientFactory httpClientFactory)
        {
            this.httpClientFactory = httpClientFactory;
        }

        /// <summary>
        /// Renders the results map of one workflow.
        /// <para>Only the signed-in owner of a workflow can read it, so a visitor without a session, or with one that ended, is sent to sign in and back.</para>
        /// </summary>
        /// <param name="id">The workflow.</param>
        /// <param name="cancellationToken">A cancellation token that can be used by the caller to cancel the asynchronous operation.</param>
        /// <returns>An <see cref="IActionResult"/> holding the page, a 400 Bad Request without an identifier, a redirect to the sign-in page carrying this address as <c>returnUrl</c>, or 503 when the session cannot be checked.</returns>
        [HttpGet("")]
        public async Task<IActionResult> MapAsync([FromQuery(Name = "id")] Guid? id, CancellationToken cancellationToken = default)
        {
            if (id is not Guid id_Temp || id_Temp == Guid.Empty)
            {
                return BadRequest();
            }

            IActionResult? actionResult = await DiGi.User.WebAPI.UI.Modify.RequireSessionAsync(this, httpClientFactory, cancellationToken);
            if (actionResult is not null)
            {
                return actionResult;
            }

            return View("View", new NodesMapViewModel(id_Temp));
        }

        /// <summary>
        /// Reads the name and the code of one county part, which the map titles its overview with. The same public GIS data every page of the site shows.
        /// </summary>
        /// <param name="id">The county part.</param>
        /// <param name="cancellationToken">A cancellation token that can be used by the caller to cancel the asynchronous operation.</param>
        /// <returns>A <see cref="Task{IActionResult}"/> holding the area, a 400 Bad Request for an invalid identifier, or a 404 Not Found when the service answered nothing.</returns>
        [HttpGet("area")]
        public async Task<IActionResult> GetAreaAsync([FromQuery(Name = "id")] int id, CancellationToken cancellationToken = default)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            HttpClient httpClient = httpClientFactory.CreateClient();

            UrlBuilder urlBuilder = new($"{Constants.Default.GISWebAPIUri}/gis/administrativeareal2D/administrativeareal2Dreferencebyid");
            urlBuilder = urlBuilder.AddParameter("id", id);

            PostgreSQL.Classes.AdministrativeAreal2DReference? administrativeAreal2DReference = await httpClient.ItemAsync<PostgreSQL.Classes.AdministrativeAreal2DReference>(urlBuilder.ToString(), cancellationToken);
            if (administrativeAreal2DReference is null)
            {
                return NotFound();
            }

            return Ok(new NodesMapAreaViewModel(administrativeAreal2DReference.Code, administrativeAreal2DReference.Name));
        }
    }
}
