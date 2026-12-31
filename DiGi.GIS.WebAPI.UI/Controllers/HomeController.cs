using Microsoft.AspNetCore.Mvc;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

namespace DiGi.GIS.WebAPI.UI.Controllers
{
    /// <summary>
    /// Provides the controller logic for handling requests to the home page of the GIS WebAPI user interface.
    /// </summary>
    [Route("")]
    public class HomeController : Controller
    {
        private readonly IHttpClientFactory httpClientFactory;

        /// <summary>
        /// Initializes a new instance of the <see cref="HomeController"/> class.
        /// </summary>
        /// <param name="httpClientFactory">The factory of the client the session of the GIS Assistant page is checked with; the other pages ask nothing.</param>
        public HomeController(IHttpClientFactory httpClientFactory)
        {
            this.httpClientFactory = httpClientFactory;
        }

        // This action will trigger for: gis.digiproject.uk/
        /// <summary>
        /// Returns the view for the Start page.
        /// </summary>
        /// <returns>An <see cref="Microsoft.AspNetCore.Mvc.IActionResult"/> result.</returns>
        [HttpGet("")]
        public IActionResult Start()
        {
            // This will look for Views/Home/Start.cshtml
            return View();
        }

        // This action will trigger for: gis.digiproject.uk/about
        /// <summary>
        /// Returns the view for the About page.
        /// </summary>
        /// <returns>An <see cref="Microsoft.AspNetCore.Mvc.IActionResult"/> result.</returns>
        [HttpGet("about")]
        public IActionResult About()
        {
            return View();
        }

        // This action will trigger for: gis.digiproject.uk/assistant
        /// <summary>
        /// Returns the view for the GIS Assistant page: the AI assistant on a page of its own, opened in a new window
        /// by the assistant panel and by the home page (DiGi.GIS.WebAPI.UI#90).
        /// <para>The page carries no conversation of its own: its script continues the one whose id the opening window
        /// left in session storage, which a browser copies into a window opened by script.</para>
        /// </summary>
        /// <param name="cancellationToken">A cancellation token that can be used by the caller to cancel the asynchronous operation.</param>
        /// <returns>An <see cref="IActionResult"/> holding the assistant view, a redirect to the sign-in page without a session or with one that ended, or 503 when the session cannot be checked.</returns>
        [HttpGet("assistant")]
        public async Task<IActionResult> AssistantAsync(CancellationToken cancellationToken = default)
        {
            IActionResult? actionResult = await DiGi.User.WebAPI.UI.Modify.RequireSessionAsync(this, httpClientFactory, cancellationToken);
            if (actionResult is not null)
            {
                return actionResult;
            }

            return View();
        }
    }
}