namespace DiGi.GIS.WebAPI.UI.ViewModels
{
    /// <summary>
    /// The name and the code of one county part, as the results map titles its overview with them.
    /// </summary>
    public class NodesMapAreaViewModel
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="NodesMapAreaViewModel"/> class.
        /// </summary>
        public NodesMapAreaViewModel() { }

        /// <summary>
        /// Initializes a new instance of the <see cref="NodesMapAreaViewModel"/> class.
        /// </summary>
        /// <param name="code">The code of the area.</param>
        /// <param name="name">The name of the area.</param>
        public NodesMapAreaViewModel(string? code, string? name)
        {
            Code = code;
            Name = name;
        }

        /// <summary>
        /// Gets the code of the area.
        /// </summary>
        public string? Code { get; }

        /// <summary>
        /// Gets the name of the area.
        /// </summary>
        public string? Name { get; }
    }
}
