using System;

namespace DiGi.GIS.WebAPI.UI.ViewModels
{
    /// <summary>
    /// The context of the results map page: the workflow whose values it draws. Everything else is read by the page's script.
    /// </summary>
    public class NodesMapViewModel
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="NodesMapViewModel"/> class.
        /// </summary>
        public NodesMapViewModel() { }

        /// <summary>
        /// Initializes a new instance of the <see cref="NodesMapViewModel"/> class for one workflow.
        /// </summary>
        /// <param name="id">The workflow.</param>
        public NodesMapViewModel(Guid id)
        {
            Id = id;
        }

        /// <summary>
        /// Gets the workflow.
        /// </summary>
        public Guid Id { get; }
    }
}
