using DiGi.Analytical.Building.Classes;
using DiGi.GIS.WebAPI.UI.Enums;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace DiGi.GIS.WebAPI.UI.Classes
{
    /// <summary>
    /// A background solar radiation job: the request it answers, the calculation prepared for it, its state and, once calculated, its results.
    /// <para>Held in memory by a <see cref="SolarJobQueue"/> and never persisted. Its state changes only through <c>Modify.TryEnqueue</c>, <c>Modify.Cancel</c> and <c>Modify.SolveAsync</c>, under the lock of the queue; read it through <c>Query.SolarJob</c> or <c>Create.SolarJobViewModel</c>.</para>
    /// </summary>
    public class SolarJob
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SolarJob"/> class in the <see cref="SolarJobStatus.Queued"/> state.
        /// </summary>
        /// <param name="id">The unique identifier of the job.</param>
        /// <param name="buildingModelId">The unique identifier of the building.</param>
        /// <param name="countyId">The optional unique identifier of the county associated with the building.</param>
        /// <param name="radius">The neighbour radius in metres.</param>
        /// <param name="receiverCount">The number of receiving surfaces (external walls and roofs) of the building.</param>
        /// <param name="buildingModel">The building, kept to reference the Building Viewer nodes of the results.</param>
        /// <param name="stationName">The name of the EPW weather station the calculation uses, or null when the file names none.</param>
        /// <param name="stationUrl">The application relative URL of the EPW file page of the station, or null.</param>
        /// <param name="calculation">The calculation, prepared with every input it needs; it is released once it has run.</param>
        /// <param name="storage">Stores the calculated result on behalf of the signed-in visitor once the calculation has completed, answering whether it was stored; null for an anonymous request. It carries the visitor's token, so it is released once it has run, and on cancellation.</param>
        public SolarJob(
            Guid id,
            long buildingModelId,
            int? countyId,
            double radius,
            int receiverCount,
            BuildingModel? buildingModel,
            string? stationName,
            string? stationUrl,
            Func<List<SurfaceSolarRadiationResult>?>? calculation,
            Func<CancellationToken, Task<bool>>? storage = null)
        {
            Id = id;
            BuildingModelId = buildingModelId;
            CountyId = countyId;
            Radius = radius;
            ReceiverCount = receiverCount;
            BuildingModel = buildingModel;
            StationName = stationName;
            StationUrl = stationUrl;
            Calculation = calculation;
            Storage = storage;
            SignedIn = storage is not null;
        }

        /// <summary> Gets the building, kept to reference the Building Viewer nodes of the results; null once the job failed or was cancelled. </summary>
        public BuildingModel? BuildingModel { get; internal set; }

        /// <summary> Gets the unique identifier of the building. </summary>
        public long BuildingModelId { get; }

        /// <summary> Gets the prepared calculation, or null once it has run or the job was cancelled. </summary>
        public Func<List<SurfaceSolarRadiationResult>?>? Calculation { get; internal set; }

        /// <summary> Gets a value indicating whether the calculated result was stored; false until the storage step has run, and always false for an anonymous request. </summary>
        public bool Saved { get; internal set; }

        /// <summary> Gets a value indicating whether the signed-in account may write shared data, as the route answered when the job was queued; false when it may not, so the storage step sends nothing; null for an anonymous request. </summary>
        public bool? SharedDataWriter { get; internal set; }

        /// <summary> Gets a value indicating whether the request carried a user token, so the result was to be stored. </summary>
        public bool SignedIn { get; }

        /// <summary> Gets the step storing the result on behalf of the signed-in visitor, or null once it has run, the job was cancelled, or the request was anonymous. </summary>
        public Func<CancellationToken, Task<bool>>? Storage { get; internal set; }

        /// <summary> Gets the optional unique identifier of the county associated with the building. </summary>
        public int? CountyId { get; }

        /// <summary> Gets the moment the job was queued. </summary>
        public DateTimeOffset CreatedAt { get; internal set; }

        /// <summary> Gets the error text of a failed job. </summary>
        public string? Error { get; internal set; }

        /// <summary> Gets the moment the job completed, failed or was cancelled. </summary>
        public DateTimeOffset? FinishedAt { get; internal set; }

        /// <summary> Gets the unique identifier of the job. </summary>
        public Guid Id { get; }

        /// <summary> Gets the order in which the job was queued, from 1. </summary>
        public long Index { get; internal set; }

        /// <summary> Gets the neighbour radius in metres. </summary>
        public double Radius { get; }

        /// <summary> Gets the number of receiving surfaces (external walls and roofs) of the building. </summary>
        public int ReceiverCount { get; }

        /// <summary> Gets the moment the calculation started. </summary>
        public DateTimeOffset? StartedAt { get; internal set; }

        /// <summary> Gets the name of the EPW weather station the calculation uses, or null when the file names none. </summary>
        public string? StationName { get; }

        /// <summary> Gets the application relative URL of the EPW file page of the station, or null. </summary>
        public string? StationUrl { get; }

        /// <summary> Gets the state of the job. </summary>
        public SolarJobStatus Status { get; internal set; } = SolarJobStatus.Queued;

        /// <summary> Gets the results of a completed job. </summary>
        public List<SurfaceSolarRadiationResult>? SurfaceSolarRadiationResults { get; internal set; }
    }
}
