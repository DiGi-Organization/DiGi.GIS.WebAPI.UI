#### [DiGi\.GIS\.WebAPI\.UI](DiGi.GIS.WebAPI.UI.Overview.md 'DiGi\.GIS\.WebAPI\.UI\.Overview')

## DiGi\.GIS\.WebAPI\.UI\.Controllers Namespace
### Classes

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController'></a>

## AddressPointController Class

Relays the address search of the GIS Web API \(gis/addresspoint\) to the pages of this application\.

The ranking is owned by the GIS Web API; this controller only forwards the query and the answer.

```csharp
public class AddressPointController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → AddressPointController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.AddressPointController(System.Net.Http.IHttpClientFactory)'></a>

## AddressPointController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [AddressPointController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.AddressPointController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.AddressPointController') class\.

```csharp
public AddressPointController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.AddressPointController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create HTTP clients\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## AddressPointController\.GetBuildingsByAddressAsync\(string, string, Nullable\<int\>, Nullable\<int\>, CancellationToken\) Method

Finds the buildings matching a free text address, in rank order\.

Status-preserving, like the area search: an upstream failure (502) or no answer (503) is distinct from the empty result (204). The body is relayed verbatim, so the `_type` discriminators of the matches are kept.

The query parameter names are the upstream contract (`[FromQuery(Name = "…")]` of DiGi.GIS.WebAPI's address point controller), which has no compile-time link to this client and ignores an unknown name silently - keep both sides in step by hand.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuildingsByAddressAsync(string? text, string? houseNumber, System.Nullable<int> countyId, System.Nullable<int> limit, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken).text'></a>

`text` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The free text to search for\. At least [AddressSearchMinimumLength](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.AddressSearchMinimumLength 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.AddressSearchMinimumLength') characters\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken).houseNumber'></a>

`houseNumber` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The optional house number narrowing the search\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county the search is limited to\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken).limit'></a>

`limit` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional largest number of matches, from 1 to [AddressSearchLimitMaximum](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.AddressSearchLimitMaximum 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.AddressSearchLimitMaximum')\. When omitted, the upstream default applies\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AddressPointController.GetBuildingsByAddressAsync(string,string,System.Nullable_int_,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') carrying the matches, a 400 Bad Request response for a text that is too short or a limit out of range, a 204 No Content response when nothing matches, a 502 Bad Gateway response when the upstream answers a failure, or a 503 Service Unavailable response when it answers nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController'></a>

## AdministrativeAreal2DController Class

Provides the pages and partial views of the administrative area feature\.

The data itself is owned by the GIS Web API (gis/administrativeareal2D); this controller only reads it and renders it, so the query rules stay owned by that service and cannot drift here.

```csharp
public class AdministrativeAreal2DController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → AdministrativeAreal2DController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.AdministrativeAreal2DController(System.Net.Http.IHttpClientFactory)'></a>

## AdministrativeAreal2DController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [AdministrativeAreal2DController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.AdministrativeAreal2DController') class\.

```csharp
public AdministrativeAreal2DController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.AdministrativeAreal2DController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create HTTP clients\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencePathsByNameAsync(string,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetAdministrativeAreal2DReferencePathsByNameAsync\(string, CancellationToken\) Method

Searches for administrative area reference paths by name\.

Status-preserving: an upstream failure (502) or no answer (503) is a refusal the page names, distinct from the empty result (204) (issue #40).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAdministrativeAreal2DReferencePathsByNameAsync(string text, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencePathsByNameAsync(string,System.Threading.CancellationToken).text'></a>

`text` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The text to search for within the name column\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencePathsByNameAsync(string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the search result, a 204 No Content response when the upstream answers no matches, a 502 Bad Gateway response when the upstream answers a failure, a 503 Service Unavailable response when it answers nothing at all, or an empty 200 response for a blank search\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Nullable_int_,System.Nullable_bool_,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync\(Nullable\<AdministrativeArealType\>, Nullable\<int\>, Nullable\<bool\>, CancellationToken\) Method

Retrieves administrative 2D area references based on the specified administrative areal type, parent identifier, and unique code filter\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType, System.Nullable<int> parentId, System.Nullable<bool> uniqueCode, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Nullable_int_,System.Nullable_bool_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The type of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Nullable_int_,System.Nullable_bool_,System.Threading.CancellationToken).parentId'></a>

`parentId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier of the parent administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Nullable_int_,System.Nullable_bool_,System.Threading.CancellationToken).uniqueCode'></a>

`uniqueCode` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Boolean](https://learn.microsoft.com/en-us/dotnet/api/system.boolean 'System\.Boolean')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

An optional flag indicating whether to filter by unique code\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Nullable_int_,System.Nullable_bool_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') representing the asynchronous operation result\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByCodeAsync(string,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetAdministrativeAreal2DReferencesByCodeAsync\(string, CancellationToken\) Method

Retrieves administrative areal 2D references by the specified code asynchronously\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAdministrativeAreal2DReferencesByCodeAsync(string code, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByCodeAsync(string,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The code used to retrieve the administrative areal 2D references\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByCodeAsync(string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') representing the asynchronous operation result\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByIdAsync(int,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetAdministrativeAreal2DReferencesByIdAsync\(int, CancellationToken\) Method

Retrieves the administrative areal 2D references by their identifier\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAdministrativeAreal2DReferencesByIdAsync(int id, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByIdAsync(int,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative areal 2D reference\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByIdAsync(int,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemByCodeAsync(string,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetItemByCodeAsync\(string, CancellationToken\) Method

Retrieves an administrative areal 2D item by its specified code\.

Answers the same page as [GetAdministrativeAreal2DReferencesByCodeAsync\(string, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetAdministrativeAreal2DReferencesByCodeAsync(string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.AdministrativeAreal2DController\.GetAdministrativeAreal2DReferencesByCodeAsync\(string, System\.Threading\.CancellationToken\)'), except that an unknown code is a 204 No Content response rather than a 404.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByCodeAsync(string code, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemByCodeAsync(string,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The code of the item to retrieve\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemByCodeAsync(string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemsByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetItemsByAdministrativeArealTypeAsync\(Nullable\<AdministrativeArealType\>, CancellationToken\) Method

Retrieves items filtered by the specified administrative area type\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemsByAdministrativeArealTypeAsync(System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemsByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The administrative area type \(e\.g\., country, voivodeship, county, municipality\) to filter by\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetItemsByAdministrativeArealTypeAsync(System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') representing the asynchronous operation result containing the items or an error response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetPolygonsByIdAsync(int,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## AdministrativeAreal2DController\.GetPolygonsByIdAsync\(int, Nullable\<double\>, Nullable\<int\>, CancellationToken\) Method

Retrieves the outlines of an administrative area, reduced for drawing as an overview map\.

An area whose territory is disconnected is stored as one row per polygon part, so an area identified by a code is drawn from every row sharing that code. An area addressed directly (a municipality or a subdivision) is drawn from its own row alone.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetPolygonsByIdAsync(int id, System.Nullable<double> reductionFactor=null, System.Nullable<int> minCount=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetPolygonsByIdAsync(int,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetPolygonsByIdAsync(int,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).reductionFactor'></a>

`reductionFactor` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional reduction factor used to simplify the geometry of the retrieved polygons\. When omitted, a factor matching the size of the area is applied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetPolygonsByIdAsync(int,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).minCount'></a>

`minCount` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional fewest points a reduced outline may keep\. When omitted, a count matching the size of the area is applied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.GetPolygonsByIdAsync(int,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') carrying one flat coordinate list per outline\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.MinimumPointCount(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType)'></a>

## AdministrativeAreal2DController\.MinimumPointCount\(AdministrativeArealType\) Method

Gives the fewest points an outline of the given kind of area is allowed to keep\.

```csharp
private static int MinimumPointCount(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType administrativeArealType);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.MinimumPointCount(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType).administrativeArealType'></a>

`administrativeArealType` [DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')

The kind of administrative area\.

#### Returns
[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')  
The fewest points to keep\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.ReductionFactor(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType)'></a>

## AdministrativeAreal2DController\.ReductionFactor\(AdministrativeArealType\) Method

Gives the reduction factor an outline of the given kind of area is simplified with\.

```csharp
private static double ReductionFactor(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType administrativeArealType);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.ReductionFactor(DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType).administrativeArealType'></a>

`administrativeArealType` [DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')

The kind of administrative area\.

#### Returns
[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')  
The reduction factor\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.AdministrativeAreal2DController.Start()'></a>

## AdministrativeAreal2DController\.Start\(\) Method

Starts the Administrative Areal 2D view\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result that renders the start view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController'></a>

## Building2DController Class

Provides the pages and partial views of the building feature\.

The data itself is owned by the GIS Web API (gis/building2D); this controller only reads it and renders it.

```csharp
public class Building2DController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → Building2DController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.Building2DController(System.Net.Http.IHttpClientFactory)'></a>

## Building2DController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [Building2DController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.Building2DController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.Building2DController') class\.

```csharp
public Building2DController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.Building2DController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetBuilding2DReferencesByAdministrativeAreal2DIdAsync(int,System.Threading.CancellationToken)'></a>

## Building2DController\.GetBuilding2DReferencesByAdministrativeAreal2DIdAsync\(int, CancellationToken\) Method

Asynchronously retrieves building 2D references associated with the specified administrative areal 2D identifier\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuilding2DReferencesByAdministrativeAreal2DIdAsync(int administrativeAreal2DId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetBuilding2DReferencesByAdministrativeAreal2DIdAsync(int,System.Threading.CancellationToken).administrativeAreal2DId'></a>

`administrativeAreal2DId` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The administrative areal 2D identifier to filter by\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetBuilding2DReferencesByAdministrativeAreal2DIdAsync(int,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') representing the asynchronous operation\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## Building2DController\.GetDetailsByReferenceAsync\(string, Nullable\<int\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Renders the standalone building details page for the specified building reference \(used e\.g\. by the "Show" button of the 3D viewer "Details" panel\)\.

The partial view _Building2DView cannot be rendered on its own: it depends on the scripts, styles and AJAX loading logic of the references master-detail layout. The building context is therefore injected into `Building2DDetailsView`, which renders only the details side and loads the partial through the same AJAX pipeline.

The building data is partitioned per county, so the by-reference lookup requires a county identifier. When it is not provided, it is resolved from the optional [x](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.Building2DController\.GetDetailsByReferenceAsync\(string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.x')/[y](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.Building2DController\.GetDetailsByReferenceAsync\(string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.y') point (e.g. the building centroid known to the 3D viewer).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetDetailsByReferenceAsync(string? reference, System.Nullable<int> countyId=null, System.Nullable<double> x=null, System.Nullable<double> y=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference string of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x'></a>

`x` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional X coordinate of a point inside the building used to resolve the county when [countyId](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).countyId 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.Building2DController\.GetDetailsByReferenceAsync\(string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.countyId') is not provided\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y'></a>

`y` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional Y coordinate of a point inside the building used to resolve the county when [countyId](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).countyId 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.Building2DController\.GetDetailsByReferenceAsync\(string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.countyId') is not provided\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetDetailsByReferenceAsync(string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') rendering the building details page\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetItemByIdAsync(long,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## Building2DController\.GetItemByIdAsync\(long, Nullable\<int\>, CancellationToken\) Method

Asynchronously retrieves a building 2D item by its unique identifier\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByIdAsync(long id, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetItemByIdAsync(long,System.Nullable_int_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the item to retrieve\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetItemByIdAsync(long,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the item\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetItemByIdAsync(long,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation, containing the [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPoint2DsByAdministrativeAreal2DIdAsync(int,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## Building2DController\.GetPoint2DsByAdministrativeAreal2DIdAsync\(int, Nullable\<int\>, CancellationToken\) Method

Retrieves the bounding\-box centres of every building of an administrative area, keyed by reference and county part, for the 2D dot rendering of the Typology area view\.

A relay of the GIS Web API's compact `gis/building2D/centroidsbyadministrativeareal2Did` (DiGi.GIS.WebAPI#40), answered without the `_type` discriminator ([Building2DCentroidsAsync\(this HttpClient, int, int, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.Building2DCentroidsAsync(thisSystem.Net.Http.HttpClient,int,int,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.Building2DCentroidsAsync\(this System\.Net\.Http\.HttpClient, int, int, System\.Threading\.CancellationToken\)')). The area is resolved upstream through its subdivision children, so a county part identifier answers the buildings of every part sharing the code, each row carrying the county part it is actually filed under - a reference is unique only per county partition, so the view joins by `(reference, countyId)`. An area resolving to no subdivision answers an empty list, which is "nothing to draw"; an upstream failure, after one retry with a doubled command timeout for a cold partition, answers [Microsoft\.AspNetCore\.Http\.StatusCodes\.Status204NoContent](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.http.statuscodes.status204nocontent 'Microsoft\.AspNetCore\.Http\.StatusCodes\.Status204NoContent') so the outline still renders without its dots.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetPoint2DsByAdministrativeAreal2DIdAsync(int administrativeAreal2DId, System.Nullable<int> commandTimeout=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPoint2DsByAdministrativeAreal2DIdAsync(int,System.Nullable_int_,System.Threading.CancellationToken).administrativeAreal2DId'></a>

`administrativeAreal2DId` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPoint2DsByAdministrativeAreal2DIdAsync(int,System.Nullable_int_,System.Threading.CancellationToken).commandTimeout'></a>

`commandTimeout` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional upstream command timeout in seconds for the first attempt\. When omitted, 30 seconds is applied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPoint2DsByAdministrativeAreal2DIdAsync(int,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') carrying the centroids as [Building2DCentroidViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.Building2DCentroidViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.Building2DCentroidViewModel') items, a 400 Bad Request response for an invalid identifier or timeout, or a 204 No Content response when the upstream answered nothing\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## Building2DController\.GetPolygonByIdAsync\(long, Nullable\<int\>, Nullable\<double\>, Nullable\<int\>, CancellationToken\) Method

Retrieves the outline of a building footprint, reduced for drawing\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetPolygonByIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> reductionFactor=null, System.Nullable<int> minCount=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional county identifier used to filter the request\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).reductionFactor'></a>

`reductionFactor` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional reduction factor for simplifying the polygon geometry\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).minCount'></a>

`minCount` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional fewest points the reduced outline may keep\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.GetPolygonByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') carrying the outline as a space separated coordinate list\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.Building2DController.Start()'></a>

## Building2DController\.Start\(\) Method

Initializes and returns the start view for the 2D building interface\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result that renders the starting view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController'></a>

## BuildingDataController Class

Provides controller endpoints for accessing and managing building data, acting as an interface between the client and the underlying GIS building data services\.

```csharp
public class BuildingDataController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → BuildingDataController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.BuildingDataController(System.Net.Http.IHttpClientFactory)'></a>

## BuildingDataController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [BuildingDataController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingDataController') class\.

```csharp
public BuildingDataController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.BuildingDataController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create and manage [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances for making API requests\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.GetTableByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## BuildingDataController\.GetTableByReferenceAsync\(string, Nullable\<int\>, CancellationToken\) Method

Asynchronously retrieves a building data table based on the specified reference and an optional county identifier\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetTableByReferenceAsync(string reference, System.Nullable<int> countyId=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.GetTableByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference string used to look up the table\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.GetTableByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional ID of the county associated with the request\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingDataController.GetTableByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') representing the HTTP response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController'></a>

## BuildingModelController Class

Provides controller endpoints for accessing analytical [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') data, acting as an interface between the client and the underlying GIS building data services\.

```csharp
public class BuildingModelController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → BuildingModelController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelController(System.Net.Http.IHttpClientFactory)'></a>

## BuildingModelController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [BuildingModelController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController') class\.

```csharp
public BuildingModelController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create and manage [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances for making API requests\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.AddTerrainAsync\(List\<GLTFNode\>, HttpClient, Circle2D, IEnumerable\<BuildingModel\>, CancellationToken\) Method

Adds the ground surface around the given circular area to the nodes of a scene, with the outlines of the buildings of the scene cut out of it\.

The surface is optional: no stored elevation points, an undeployed or unreachable terrain service and a timeout all leave the scene exactly as it was, so a building scene never depends on terrain being there.

```csharp
private static System.Threading.Tasks.Task AddTerrainAsync(System.Collections.Generic.List<DiGi.GLTF.Classes.GLTFNode> gLTFNodes, System.Net.Http.HttpClient httpClient, DiGi.Geometry.Planar.Classes.Circle2D? circle2D, System.Collections.Generic.IEnumerable<DiGi.Analytical.Building.Classes.BuildingModel>? buildingModels, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken).gLTFNodes'></a>

`gLTFNodes` [System\.Collections\.Generic\.List&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[DiGi\.GLTF\.Classes\.GLTFNode](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfnode 'DiGi\.GLTF\.Classes\.GLTFNode')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')

The nodes of the scene being built\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken).httpClient'></a>

`httpClient` [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient')

The HTTP client used for the request\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken).circle2D'></a>

`circle2D` [DiGi\.Geometry\.Planar\.Classes\.Circle2D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.planar.classes.circle2d 'DiGi\.Geometry\.Planar\.Classes\.Circle2D')

The circular area of ground to show, in PL\-1992 \(EPSG:2180\) metres\. This value can be null\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken).buildingModels'></a>

`buildingModels` [System\.Collections\.Generic\.IEnumerable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')[DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')

The buildings of the scene, whose outlines are cut out of the ground so it does not run through their interiors \(see [TerrainGLTFNode\(this GLTFNode, IEnumerable&lt;BuildingModel&gt;, Circle2D, double, double\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Create.TerrainGLTFNode(thisDiGi.GLTF.Classes.GLTFNode,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,DiGi.Geometry.Planar.Classes.Circle2D,double,double) 'DiGi\.GIS\.WebAPI\.UI\.Create\.TerrainGLTFNode\(this DiGi\.GLTF\.Classes\.GLTFNode, System\.Collections\.Generic\.IEnumerable\<DiGi\.Analytical\.Building\.Classes\.BuildingModel\>, DiGi\.Geometry\.Planar\.Classes\.Circle2D, double, double\)')\)\. This value can be null\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.AddTerrainAsync(System.Collections.Generic.List_DiGi.GLTF.Classes.GLTFNode_,System.Net.Http.HttpClient,DiGi.Geometry.Planar.Classes.Circle2D,System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task 'System\.Threading\.Tasks\.Task')  
A [System\.Threading\.Tasks\.Task](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task 'System\.Threading\.Tasks\.Task') representing the asynchronous operation\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelReference(string)'></a>

## BuildingModelController\.BuildingModelReference\(string\) Method

Gets the plain building reference of a reference text, unwrapping a ComplexReference that carries it together with its county \(see `PostgreSQL.Create.Reference`\), so two forms of the same building compare equal\.

```csharp
private static string? BuildingModelReference(string? referenceText);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelReference(string).referenceText'></a>

`referenceText` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference text, plain or complex\. This value can be null\.

#### Returns
[System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')  
The plain building reference, or the text itself when it holds none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken)'></a>

## BuildingModelController\.BuildingModelsByCircleAsync\(HttpClient, double, double, double, CancellationToken\) Method

Asynchronously retrieves the [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') items whose position lies within the given circle from the GIS Web API\.

```csharp
private static System.Threading.Tasks.Task<System.Collections.Generic.List<DiGi.Analytical.Building.Classes.BuildingModel>?> BuildingModelsByCircleAsync(System.Net.Http.HttpClient httpClient, double centerX, double centerY, double radius, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken).httpClient'></a>

`httpClient` [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient')

The HTTP client used for the request\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken).centerX'></a>

`centerX` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken).centerY'></a>

`centerY` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The radius of the search circle in meters\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.BuildingModelsByCircleAsync(System.Net.Http.HttpClient,double,double,double,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[System\.Collections\.Generic\.List&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
The buildings found, or [null](https://docs.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/null 'https://docs\.microsoft\.com/en\-us/dotnet/csharp/language\-reference/keywords/null') when the request fails\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.EnvelopeGLTFNodes(System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_)'></a>

## BuildingModelController\.EnvelopeGLTFNodes\(IEnumerable\<BuildingModel\>\) Method

Converts each of the given buildings into [DiGi\.GLTF\.Classes\.GLTFNode](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfnode 'DiGi\.GLTF\.Classes\.GLTFNode') instances at [DiGi\.Analytical\.Building\.Enums\.BuildingModelDetailLevel\.Envelope](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.enums.buildingmodeldetaillevel.envelope 'DiGi\.Analytical\.Building\.Enums\.BuildingModelDetailLevel\.Envelope') detail, referenced by the reference stored on the building\.

```csharp
private static System.Collections.Generic.List<DiGi.GLTF.Classes.GLTFNode> EnvelopeGLTFNodes(System.Collections.Generic.IEnumerable<DiGi.Analytical.Building.Classes.BuildingModel> buildingModels);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.EnvelopeGLTFNodes(System.Collections.Generic.IEnumerable_DiGi.Analytical.Building.Classes.BuildingModel_).buildingModels'></a>

`buildingModels` [System\.Collections\.Generic\.IEnumerable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')[DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')

The buildings to convert\.

#### Returns
[System\.Collections\.Generic\.List&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[DiGi\.GLTF\.Classes\.GLTFNode](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfnode 'DiGi\.GLTF\.Classes\.GLTFNode')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')  
The nodes of all the buildings, in world coordinates\. The list is empty when nothing could be converted\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetBuildingModelByIdAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Renders the 3D viewer page for a single building\. The page itself carries no geometry; the viewer streams the binary glTF payload from the glb endpoint\.

The page offers the "Solar radiation" panel ([GetViewByBuildingModelIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetViewByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')), with [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetBuildingModelByIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') as the neighbour radius limited by [SolarRadius\(Nullable&lt;double&gt;\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.SolarRadius(System.Nullable_double_) 'DiGi\.GIS\.WebAPI\.UI\.Query\.SolarRadius\(System\.Nullable\<double\>\)').

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuildingModelByIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional minimum view range in metres \(the "View range" slider then spans it to [BuildingViewRangeFactor](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingViewRangeFactor 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingViewRangeFactor') times it and the ground is loaded out to that maximum\); when null, [TerrainRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.TerrainRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.TerrainRadius') is used\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the glTF scene view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingsGLBByRadiusAsync(double,double,double,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetBuildingsGLBByRadiusAsync\(double, double, double, CancellationToken\) Method

Asynchronously retrieves all building models within the specified circular area from the PostgreSQL database via the GIS Web API, converts each [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') into a batched [DiGi\.GLTF\.Classes\.GLTFScene](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfscene 'DiGi\.GLTF\.Classes\.GLTFScene') with buildings selectable as whole envelopes and streams it as a binary glTF \(\.glb\) payload\.

The search is purely spatial: the area may span multiple counties, so no county identifier is required.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuildingsGLBByRadiusAsync(double centerX, double centerY, double radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingsGLBByRadiusAsync(double,double,double,System.Threading.CancellationToken).centerX'></a>

`centerX` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingsGLBByRadiusAsync(double,double,double,System.Threading.CancellationToken).centerY'></a>

`centerY` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingsGLBByRadiusAsync(double,double,double,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The radius of the search circle in meters\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingsGLBByRadiusAsync(double,double,double,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetGLBBuildingModelByIdAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the 3D [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') for the building with the specified unique identifier from the database \(see [BuildingModelAsync\(this HttpClient, long, Nullable&lt;int&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.BuildingModelAsync(thisSystem.Net.Http.HttpClient,long,System.Nullable_int_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.BuildingModelAsync\(this System\.Net\.Http\.HttpClient, long, System\.Nullable\<int\>, System\.Threading\.CancellationToken\)')\), converts each of its components \(walls, floors and roofs\) into a separate node of a batched [DiGi\.GLTF\.Classes\.GLTFScene](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfscene 'DiGi\.GLTF\.Classes\.GLTFScene') \(translated to a local origin\) and streams it as a binary glTF \(\.glb\) payload\.

Each component carries its own identity in the scene object map, so the 3D viewer can hit-test and select individual components instead of the building as a whole.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetGLBBuildingModelByIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional minimum view range in metres \(the "View range" slider then spans it to [BuildingViewRangeFactor](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingViewRangeFactor 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingViewRangeFactor') times it and the ground is loaded out to that maximum\); when null, [TerrainRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.TerrainRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.TerrainRadius') is used\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetGLBSurroundingsByBuildingIdAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the buildings surrounding the building with the specified unique identifier and streams them as a binary glTF \(\.glb\) payload of non\-selectable "surroundings" nodes \(see [SurroundingName](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SurroundingName 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SurroundingName')\), which the Building Viewer loads lazily when the user asks to show the surrounding elements\.

The buildings are converted at [DiGi\.Analytical\.Building\.Enums\.BuildingModelDetailLevel\.Envelope](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.enums.buildingmodeldetaillevel.envelope 'DiGi\.Analytical\.Building\.Enums\.BuildingModelDetailLevel\.Envelope') detail, the target building itself and the terrain are left out, and the scene is translated to the same local origin as the one of [GetGLBBuildingModelByIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetGLBBuildingModelByIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)'), so the two payloads line up.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetGLBSurroundingsByBuildingIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the target building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional search radius in metres around the building; when null, [SurroundingRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SurroundingRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SurroundingRadius') is used\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file, or no content when the building has no neighbours\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetItemByAddressAsync\(string, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Asynchronously opens the building named by an address search match: the building is resolved by [reference](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).reference 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetItemByAddressAsync\(string, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.reference') alone \(the point only selects the county part, see [Building2DReferenceByPointAsync\(this HttpClient, string, Nullable&lt;int&gt;, Nullable&lt;double&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.Building2DReferenceByPointAsync(thisSystem.Net.Http.HttpClient,string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.Building2DReferenceByPointAsync\(this System\.Net\.Http\.HttpClient, string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')\) and the request is redirected to [GetBuildingModelByIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetBuildingModelByIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')\.

Unlike [GetItemByReferenceAsync\(string, double, double, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetItemByReferenceAsync\(string, double, double, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)') it does not search a circle around the point, so a match farther from its footprint than [BuildingSearchRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingSearchRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingSearchRadius') still opens, and a building that does not resolve is never replaced by a neighbouring one.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByAddressAsync(string? reference, System.Nullable<double> x, System.Nullable<double> y, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the matched building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x'></a>

`x` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the address point, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y'></a>

`y` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the address point, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByAddressAsync(string,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A redirect to the building page, a bad request when the reference or the point is missing or not finite, or a not found response when the reference does not resolve\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## BuildingModelController\.GetItemByReferenceAsync\(string, double, double, Nullable\<double\>, CancellationToken\) Method

Asynchronously loads a [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') from the GIS Web API by searching for the building at the specified coordinates, converts its components into separate selectable [DiGi\.GLTF\.Classes\.GLTFNode](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfnode 'DiGi\.GLTF\.Classes\.GLTFNode') instances and renders the 3D viewer page\.

Of the models found at the point, the one whose stored reference is [reference](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).reference 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetItemByReferenceAsync\(string, double, double, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.reference') is shown, so a neighbour within [BuildingSearchRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingSearchRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingSearchRadius') is never shown in its place; without a match the first one found is, as before.

The shown building is also resolved to its identifier and county ([Building2DReferenceByPointAsync\(this HttpClient, string, Nullable&lt;int&gt;, Nullable&lt;double&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.Building2DReferenceByPointAsync(thisSystem.Net.Http.HttpClient,string,System.Nullable_int_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.Building2DReferenceByPointAsync\(this System\.Net\.Http\.HttpClient, string, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')), concurrently with the model read. When it resolves, the page offers the "Solar radiation" panel and its component nodes take the root reference of [GetGLBBuildingModelByIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBBuildingModelByIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetGLBBuildingModelByIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)'), so the solar results name them; otherwise the panel is left out and the model's stored reference is the root, as before.

A resolved building also gets the "Show surrounding elements" option ([GetGLBSurroundingsByBuildingIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetGLBSurroundingsByBuildingIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingModelController\.GetGLBSurroundingsByBuildingIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')), and the scene takes the building centre as its local origin so the two payloads line up; an unresolved one is shown without it.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByReferenceAsync(string reference, double x, double y, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the building model\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the building centroid\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the building centroid\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional minimum view range in metres \(the "View range" slider then spans it to [BuildingViewRangeFactor](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingViewRangeFactor 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingViewRangeFactor') times it and the ground is loaded out to that maximum\); when null, [TerrainRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.TerrainRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.TerrainRadius') is used\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemByReferenceAsync(string,double,double,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') rendering the 3D glTF scene view or a not found response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemsByRadius(double,double,double)'></a>

## BuildingModelController\.GetItemsByRadius\(double, double, double\) Method

Renders the 3D viewer page for all buildings within the specified circular area\. The page itself carries no geometry; the viewer streams the binary glTF payload from the glb endpoint\.

The search is purely spatial: the area may span multiple counties, so no county identifier is required.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetItemsByRadius(double centerX, double centerY, double radius);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemsByRadius(double,double,double).centerX'></a>

`centerX` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemsByRadius(double,double,double).centerY'></a>

`centerY` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the center of the search circle\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.GetItemsByRadius(double,double,double).radius'></a>

`radius` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The radius of the search circle in meters\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the glTF scene view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.Start()'></a>

## BuildingModelController\.Start\(\) Method

Handles the HTTP GET request to the root endpoint and returns the 3D viewer landing page\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') representing the start view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.TryGetReferenceText(DiGi.Analytical.Building.Classes.BuildingModel)'></a>

## BuildingModelController\.TryGetReferenceText\(BuildingModel\) Method

Reads the reference text stored on a building\.

```csharp
private static string? TryGetReferenceText(DiGi.Analytical.Building.Classes.BuildingModel buildingModel);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingModelController.TryGetReferenceText(DiGi.Analytical.Building.Classes.BuildingModel).buildingModel'></a>

`buildingModel` [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel')

The building\.

#### Returns
[System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')  
The reference text, or [null](https://docs.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/null 'https://docs\.microsoft\.com/en\-us/dotnet/csharp/language\-reference/keywords/null') when the building carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController'></a>

## BuildingShapeController Class

Provides the Building Shape labelling page \(DiGi\.GIS\.WebAPI\.UI\#86\) and the endpoints it uses, each relaying to `gis/buildingshape` of the GIS Web API with the visitor's session presented as a bearer token\.

The page is part of the Building Shape Accuracy feature (DiGi.GIS#12): a signed-in annotator labels the footprints of the fixed sample [BuildingShapeSampleKey](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingShapeSampleKey 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingShapeSampleKey') one by one, blind to the solver's answer. The page action checks the session with the user service (`Modify.RequireSessionAsync` of DiGi.User.WebAPI.UI), and every other action answers 401 without one, which `wwwroot/js/user.js` deals with.

The relays store nothing and reinterpret nothing but one status: an upstream 404 of the next-item read means the annotator has labelled every item, answered here as the empty object `{}` so the page shows its finished state instead of an error. Every other status passes through; a service that answered nothing at all is 503.

```csharp
public class BuildingShapeController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → BuildingShapeController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.BuildingShapeController(System.Net.Http.IHttpClientFactory)'></a>

## BuildingShapeController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [BuildingShapeController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingShapeController') class\.

```csharp
public BuildingShapeController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.BuildingShapeController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create HTTP clients\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetImageAsync(System.Nullable_int_,string,System.Threading.CancellationToken)'></a>

## BuildingShapeController\.GetImageAsync\(Nullable\<int\>, string, CancellationToken\) Method

Reads the newest orthophoto of a footprint as JPEG bytes, the context drawn under the outline\.

The photo years are read first (with the reference fallback) and the newest one is fetched; a footprint without photos answers 404, which the page turns into an outline on a plain background. Both reads keep the upstream status (Coding - WebAPI Contracts, section 3), so an outage is never shown as "no orthophoto": a service that answered nothing is 503, a body that is not a year list or a photo without bytes is 502, and any other failure status is mirrored.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetImageAsync(System.Nullable<int> countyId, string? reference, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetImageAsync(System.Nullable_int_,string,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The county part the footprint is filed under, or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetImageAsync(System.Nullable_int_,string,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the footprint\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetImageAsync(System.Nullable_int_,string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the image, 404 when there is none, 400 without a reference, 401 without a session, 502 for an unreadable upstream answer, 503 when the service answered nothing at all, or the failure status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetLabelsAsync(System.Threading.CancellationToken)'></a>

## BuildingShapeController\.GetLabelsAsync\(CancellationToken\) Method

Relays every label of the sample, by every annotator, for the export\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetLabelsAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetLabelsAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the labels as the service answered them, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetNextAsync(System.Nullable_int_,System.Threading.CancellationToken)'></a>

## BuildingShapeController\.GetNextAsync\(Nullable\<int\>, CancellationToken\) Method

Relays the annotator's next unlabelled footprint of the sample, without the solver shape\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetNextAsync(System.Nullable<int> afterOrdinal, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetNextAsync(System.Nullable_int_,System.Threading.CancellationToken).afterOrdinal'></a>

`afterOrdinal` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The ordinal of the item last seen or skipped, so the search starts after it and wraps around; omitted to start from the beginning\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetNextAsync(System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the item as the service answered it, `{}` when every item is labelled, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetProgressAsync(System.Threading.CancellationToken)'></a>

## BuildingShapeController\.GetProgressAsync\(CancellationToken\) Method

Relays the annotator's progress through the sample as `{ Labelled, Total }`\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetProgressAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetProgressAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the counts, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetSampleItemsAsync(System.Threading.CancellationToken)'></a>

## BuildingShapeController\.GetSampleItemsAsync\(CancellationToken\) Method

Relays every item of the sample with its solver shape, for the export only; the page never reads it while labelling\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetSampleItemsAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.GetSampleItemsAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the items as the service answered them, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.RelayGetAsync(string,bool,System.Threading.CancellationToken)'></a>

## BuildingShapeController\.RelayGetAsync\(string, bool, CancellationToken\) Method

Relays one session\-gated GET to the GIS Web API and answers its JSON body verbatim with its status\.

```csharp
private System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> RelayGetAsync(string requestUri, bool notFoundAsEmpty, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.RelayGetAsync(string,bool,System.Threading.CancellationToken).requestUri'></a>

`requestUri` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The GIS Web API URL to relay to\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.RelayGetAsync(string,bool,System.Threading.CancellationToken).notFoundAsEmpty'></a>

`notFoundAsEmpty` [System\.Boolean](https://learn.microsoft.com/en-us/dotnet/api/system.boolean 'System\.Boolean')

True to answer an upstream 404 as the empty object `{}` \(the next\-item read's "every item labelled"\)\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.RelayGetAsync(string,bool,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
The relayed answer: the body on 200, `{}` on a 404 when [notFoundAsEmpty](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.RelayGetAsync(string,bool,System.Threading.CancellationToken).notFoundAsEmpty 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.BuildingShapeController\.RelayGetAsync\(string, bool, System\.Threading\.CancellationToken\)\.notFoundAsEmpty') is set, 401 without a session, 503 when the service answered nothing at all, otherwise the upstream status\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.SetLabelAsync(System.Threading.CancellationToken)'></a>

## BuildingShapeController\.SetLabelAsync\(CancellationToken\) Method

Relays the annotator's label of one sample item, forwarding the posted body verbatim and answering with the status the service mirrored\.

The interpreter and the timestamp are stamped by the service from the bearer token and its clock, never read from the body.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> SetLabelAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.SetLabelAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with; 400 for an empty body, 401 without a session, 503 when the service answered nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.StartAsync(System.Threading.CancellationToken)'></a>

## BuildingShapeController\.StartAsync\(CancellationToken\) Method

Returns the Building Shape labelling page, for a visitor whose session the user service accepts\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> StartAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.BuildingShapeController.StartAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the labelling view, a redirect to the sign\-in page without a session or with one that ended, or 503 when the session cannot be checked\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController'></a>

## CommunicationController Class

Provides the communication analysis feature: an input page for the analyzed circular area, the 3D scene view with the antenna toolbar and the calculation endpoint that fetches the analyzed area buildings and solves the radio propagation between the placed antennas in process\.

```csharp
public class CommunicationController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → CommunicationController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.CommunicationController(System.Net.Http.IHttpClientFactory)'></a>

## CommunicationController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [CommunicationController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.CommunicationController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.CommunicationController') class\.

```csharp
public CommunicationController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.CommunicationController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.CalculateAsync(DiGi.GIS.WebAPI.UI.Classes.CommunicationCalculationParameter,System.Threading.CancellationToken)'></a>

## CommunicationController\.CalculateAsync\(CommunicationCalculationParameter, CancellationToken\) Method

Executes the communication calculation for the antennas placed in the 3D view\.

The buildings of the analyzed area are fetched as [DiGi\.Analytical\.Building\.Classes\.BuildingModel](https://learn.microsoft.com/en-us/dotnet/api/digi.analytical.building.classes.buildingmodel 'DiGi\.Analytical\.Building\.Classes\.BuildingModel') instances and converted to [DiGi\.Communication\.Classes\.ScatteringObject](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.classes.scatteringobject 'DiGi\.Communication\.Classes\.ScatteringObject') instances, packaged together with the antennas into a [DiGi\.Communication\.Classes\.GeometricalPropagationModel](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.classes.geometricalpropagationmodel 'DiGi\.Communication\.Classes\.GeometricalPropagationModel') and solved in process ([DiGi\.Communication\.Classes\.ScatteringSolver](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.classes.scatteringsolver 'DiGi\.Communication\.Classes\.ScatteringSolver') + [DiGi\.Communication\.Classes\.AngularPowerDistributionSolver](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.classes.angularpowerdistributionsolver 'DiGi\.Communication\.Classes\.AngularPowerDistributionSolver')); nothing is persisted.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> CalculateAsync(DiGi.GIS.WebAPI.UI.Classes.CommunicationCalculationParameter? communicationCalculationParameter, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.CalculateAsync(DiGi.GIS.WebAPI.UI.Classes.CommunicationCalculationParameter,System.Threading.CancellationToken).communicationCalculationParameter'></a>

`communicationCalculationParameter` [CommunicationCalculationParameter](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.CommunicationCalculationParameter 'DiGi\.GIS\.WebAPI\.UI\.Classes\.CommunicationCalculationParameter')

The analyzed circular area and the antennas placed by the user\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.CalculateAsync(DiGi.GIS.WebAPI.UI.Classes.CommunicationCalculationParameter,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the [DiGi\.Communication\.WebAPI\.Classes\.GeometricalPropagationResult](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.webapi.classes.geometricalpropagationresult 'DiGi\.Communication\.WebAPI\.Classes\.GeometricalPropagationResult') JSON grouped by delay \(ascending\): the propagation ellipsoids, the scattering polylines \(one per [DiGi\.Communication\.Classes\.ScatteringPointGroup](https://learn.microsoft.com/en-us/dotnet/api/digi.communication.classes.scatteringpointgroup 'DiGi\.Communication\.Classes\.ScatteringPointGroup')\) and the angular power distribution vectors, all in world coordinates\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.GetBuildingsByRadius(double,double,double)'></a>

## CommunicationController\.GetBuildingsByRadius\(double, double, double\) Method

Renders the communication 3D scene view for all buildings within the specified circular area \(streamed as a binary glTF payload from the existing glb endpoint\) together with the antenna toolbar\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetBuildingsByRadius(double centerX, double centerY, double radius);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.GetBuildingsByRadius(double,double,double).centerX'></a>

`centerX` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the center of the analyzed circular area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.GetBuildingsByRadius(double,double,double).centerY'></a>

`centerY` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the center of the analyzed circular area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.GetBuildingsByRadius(double,double,double).radius'></a>

`radius` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The radius of the analyzed circular area in meters\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the communication scene view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.CommunicationController.Start()'></a>

## CommunicationController\.Start\(\) Method

Initializes and returns the start view of the communication analysis feature\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result that renders the starting view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController'></a>

## EPWFileController Class

Provides controller endpoints for accessing and managing EPW file data\.

```csharp
public class EPWFileController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → EPWFileController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.EPWFileController(System.Net.Http.IHttpClientFactory)'></a>

## EPWFileController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [EPWFileController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.EPWFileController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.EPWFileController') class\.

```csharp
public EPWFileController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.EPWFileController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The HTTP client factory\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.GetEPWFileAsync(double,double,System.Threading.CancellationToken)'></a>

## EPWFileController\.GetEPWFileAsync\(double, double, CancellationToken\) Method

Asynchronously retrieves an EPW file based on the specified coordinates\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetEPWFileAsync(double x, double y, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.GetEPWFileAsync(double,double,System.Threading.CancellationToken).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.GetEPWFileAsync(double,double,System.Threading.CancellationToken).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.EPWFileController.GetEPWFileAsync(double,double,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') representing the HTTP response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController'></a>

## HeatTransferCoefficientController Class

Controller responsible for handling requests related to heat transfer coefficients,
providing data based on year or building reference\.

```csharp
public class HeatTransferCoefficientController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → HeatTransferCoefficientController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.HeatTransferCoefficientController(System.Net.Http.IHttpClientFactory)'></a>

## HeatTransferCoefficientController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [HeatTransferCoefficientController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.HeatTransferCoefficientController') class\.

```csharp
public HeatTransferCoefficientController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.HeatTransferCoefficientController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The HTTP client factory used to create clients for external API communication\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.GetRegulatedHeatTransferCoefficientsByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## HeatTransferCoefficientController\.GetRegulatedHeatTransferCoefficientsByReferenceAsync\(string, Nullable\<int\>, CancellationToken\) Method

Retrieves regulated heat transfer coefficients for a building identified by its reference,
determining the applicable year based on the building's construction data\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetRegulatedHeatTransferCoefficientsByReferenceAsync(string reference, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.GetRegulatedHeatTransferCoefficientsByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference string of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.GetRegulatedHeatTransferCoefficientsByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier for the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HeatTransferCoefficientController.GetRegulatedHeatTransferCoefficientsByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') containing a partial view with the coefficient data, or an error result if the request fails\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController'></a>

## HomeController Class

Provides the controller logic for handling requests to the home page of the GIS WebAPI user interface\.

```csharp
public class HomeController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → HomeController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.HomeController(System.Net.Http.IHttpClientFactory)'></a>

## HomeController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [HomeController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.HomeController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.HomeController') class\.

```csharp
public HomeController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.HomeController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The factory of the client the session of the GIS Assistant page is checked with; the other pages ask nothing\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.About()'></a>

## HomeController\.About\(\) Method

Returns the view for the About page\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult About();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.AssistantAsync(System.Threading.CancellationToken)'></a>

## HomeController\.AssistantAsync\(CancellationToken\) Method

Returns the view for the GIS Assistant page: the AI assistant on a page of its own, opened in a new window
by the assistant panel and by the home page \(DiGi\.GIS\.WebAPI\.UI\#90\)\.

The page carries no conversation of its own: its script continues the one whose id the opening window
            left in session storage, which a browser copies into a window opened by script.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> AssistantAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.AssistantAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the assistant view, a redirect to the sign\-in page without a session or with one that ended, or 503 when the session cannot be checked\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.HomeController.Start()'></a>

## HomeController\.Start\(\) Method

Returns the view for the Start page\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController'></a>

## NodesMapController Class

Provides the results map of a DiGi Node workflow \(DiGi\.GIS\.WebAPI\.UI\#105\): every building of its county parts as a dot coloured by a value the workflow calculated, a table of the same values, and the overview of out\-of\-date results\.

The workflow, its values and the overview are read by the page's script from the `user/nodes` relay routes of this host, with the visitor's own session: nothing of them passes through this controller.

```csharp
public class NodesMapController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → NodesMapController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.NodesMapController(System.Net.Http.IHttpClientFactory)'></a>

## NodesMapController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [NodesMapController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.NodesMapController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.NodesMapController') class\.

```csharp
public NodesMapController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.NodesMapController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The factory of the clients the area lookup reads with\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.GetAreaAsync(int,System.Threading.CancellationToken)'></a>

## NodesMapController\.GetAreaAsync\(int, CancellationToken\) Method

Reads the name and the code of one county part, which the map titles its overview with\. The same public GIS data every page of the site shows\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaAsync(int id, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.GetAreaAsync(int,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The county part\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.GetAreaAsync(int,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the area, a 400 Bad Request for an invalid identifier, or a 404 Not Found when the service answered nothing\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.MapAsync(System.Nullable_System.Guid_,System.Threading.CancellationToken)'></a>

## NodesMapController\.MapAsync\(Nullable\<Guid\>, CancellationToken\) Method

Renders the results map of one workflow\.

Only the signed-in owner of a workflow can read it, so a visitor without a session, or with one that ended, is sent to sign in and back.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> MapAsync(System.Nullable<System.Guid> id, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.MapAsync(System.Nullable_System.Guid_,System.Threading.CancellationToken).id'></a>

`id` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Guid](https://learn.microsoft.com/en-us/dotnet/api/system.guid 'System\.Guid')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The workflow\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.NodesMapController.MapAsync(System.Nullable_System.Guid_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the page, a 400 Bad Request without an identifier, a redirect to the sign\-in page carrying this address as `returnUrl`, or 503 when the session cannot be checked\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController'></a>

## OccupancyDataController Class

Controller responsible for handling requests related to occupancy data for 2D buildings\.

```csharp
public class OccupancyDataController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → OccupancyDataController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.OccupancyDataController(System.Net.Http.IHttpClientFactory)'></a>

## OccupancyDataController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [OccupancyDataController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OccupancyDataController') class\.

```csharp
public OccupancyDataController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.OccupancyDataController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The HTTP client factory used to create clients for external API communication\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.GetBuilding2DItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## OccupancyDataController\.GetBuilding2DItemByReferenceAsync\(string, Nullable\<int\>, CancellationToken\) Method

Retrieves the occupancy data and building reference for a specific 2D building item by its reference\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuilding2DItemByReferenceAsync(string reference, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.GetBuilding2DItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference string of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.GetBuilding2DItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional ID of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OccupancyDataController.GetBuilding2DItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult'), which returns a partial view containing the occupancy data if successful; otherwise, a bad request or no content response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController'></a>

## OrtoDataController Class

Provides the Orto Data verification page and the endpoints it uses, each relaying to the GIS Web API with the visitor's session presented as a bearer token\.

Distinct from [OrtoDatasController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDatasController'), which serves the orthophoto coverage panel of the building details page. This controller is the whole of a standalone page: it draws a building that has photos but no user year built answer yet, shows one card per photo year, and records the reviewer's answer.

The page requires a session: the page action checks it with the user service (`Modify.RequireSessionAsync` of DiGi.User.WebAPI.UI), and every other action answers 401 without one, which `wwwroot/js/user.js` deals with.

The `area/` actions serve the page's second mode, the Full-interpretation test areas (issue #84): epoch years and imagery for a bounding box, the area with its sampled cells and drawn objects, the footprint overlay, and the label read and upsert that record present / absent / indeterminate per object × epoch, plus the read-only E3 validation summary of an area (issue #100). They are relays and nothing more - query names, bodies and statuses pass through as the sibling `/gis/ortoarea/` routes define them (DiGi.GIS.WebAPI#74), so the UI stays a store-nothing session gate over that service.

```csharp
public class OrtoDataController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → OrtoDataController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.OrtoDataController(System.Net.Http.IHttpClientFactory)'></a>

## OrtoDataController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [OrtoDataController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController') class\.

```csharp
public OrtoDataController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.OrtoDataController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create HTTP clients\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaAvailableYearsAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Relays the epoch years whose imagery covers a bounding box \- the years the area mode of the page renders one epoch card for\.

The answer is parsed into the year array rather than passed through as text, so the page is handed exactly the contract the table promises: an upstream 200 `[]` is an area with no epochs, not an error.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaAvailableYearsAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaAvailableYearsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the years, 400 when a corner is missing or not a number, 401 without a session, 502 when a 200 body is not a year array, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaBuildingsAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Relays the building footprints within a bounding box \- the area mode's footprint overlay \- passing the spatial tolerance through, invariantly, and defaulting to the upstream default when the caller names none\.

The upstream endpoint is the existing session-agnostic footprint read; this relay still gates it on this application's session, so the whole page keeps one session depth.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaBuildingsAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Nullable<double> tolerance, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).tolerance'></a>

`tolerance` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The spatial tolerance in metres, or null / NaN to relay [OrtoAreaTolerance](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.OrtoAreaTolerance 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.OrtoAreaTolerance') \- the upstream default, spelled out rather than left implicit\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaBuildingsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the upstream body, 400 when a corner is missing or not a number, 401 without a session, 404 when no footprint lies in the bounding box, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaExportAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Relays the server\-side label export of the page's area mode: the CSV of every interpreter's label rows of the area, built by the GIS Web API \([OrtoAreaLabelsExportUri](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.OrtoAreaLabelsExportUri 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.OrtoAreaLabelsExportUri')\), passed through byte for byte\.

Status-preserving like [GetAreaImageAsync\(Nullable&lt;double&gt;, Nullable&lt;double&gt;, Nullable&lt;double&gt;, Nullable&lt;double&gt;, Nullable&lt;short&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController\.GetAreaImageAsync\(System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<short\>, System\.Threading\.CancellationToken\)'): the page tells a service that does not offer the export yet (404, before the GIS Web API is deployed) from a failure, and builds the file itself only in the first case.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaExportAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaExportAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the CSV file, 400 when a corner is missing or not a number, 401 without a session, 502 when a 200 carried no bytes, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaImageAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<short\>, CancellationToken\) Method

Relays the orthophoto image of a test area for one epoch year, as JPEG bytes\.

Status-preserving rather than collapsing through [BytesAsync\(this HttpClient, string, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.BytesAsync(thisSystem.Net.Http.HttpClient,string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.BytesAsync\(this System\.Net\.Http\.HttpClient, string, System\.Threading\.CancellationToken\)'): unlike the building image read, whose upstream endpoint is anonymous, this upstream route is session-gated, and the page must be able to tell an epoch the negative cache holds no imagery for (the upstream 404, rendered as an "indeterminate" badge - a missing image is data, not a hidden card) from a service that answered nothing (503).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaImageAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Nullable<short> year, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).year'></a>

`year` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int16](https://learn.microsoft.com/en-us/dotnet/api/system.int16 'System\.Int16')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The epoch year to read, or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaImageAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the image, 400 when a corner or the year is missing, 401 without a session, 404 when there is no imagery for the epoch, 502 when a 200 carried no bytes, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaItemsAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Relays the area read behind the page's area mode: the test area with its sampled cells, its drawn objects and the label rows of every interpreter, verbatim\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaItemsAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaItemsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the upstream body, 400 when a corner is missing or not a number, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaLabelsAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Relays the label read behind the page's area mode: every label row of the area, all interpreters', verbatim \- one export carries them all for the agreement computation\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaLabelsAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaLabelsAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the upstream body, 400 when a corner is missing or not a number, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetAreaValidationSummaryAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<short\>, List\<string\>, CancellationToken\) Method

Relays the E3 validation summary of a test area \(issue \#100\): the interpreted reference sample of one epoch compared with BDOT10k \- commission, omission and the indeterminate share \- and, for each open building dataset named, how many reference objects it detects, verbatim\.

Read-only and counts only, but behind the session like every route of the service. [epochyear](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).epochyear 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController\.GetAreaValidationSummaryAsync\(System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<short\>, System\.Collections\.Generic\.List\<string\>, System\.Threading\.CancellationToken\)\.epochyear') is relayed only when given (the service then takes the latest labelled epoch), and every [datasetkeys](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).datasetkeys 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController\.GetAreaValidationSummaryAsync\(System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<short\>, System\.Collections\.Generic\.List\<string\>, System\.Threading\.CancellationToken\)\.datasetkeys') value travels as its own repeated `datasetkeys` parameter, in order, because the service binds a list and [DiGi\.WebAPI\.Classes\.UrlBuilder\.AddParameter\(System\.String,System\.String\)](https://learn.microsoft.com/en-us/dotnet/api/digi.webapi.classes.urlbuilder.addparameter#digi-webapi-classes-urlbuilder-addparameter(system-string-system-string) 'DiGi\.WebAPI\.Classes\.UrlBuilder\.AddParameter\(System\.String,System\.String\)') keeps only the last value of a name. The service's command timeout is not relayed: its default applies.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetAreaValidationSummaryAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, System.Nullable<short> epochyear, System.Collections.Generic.List<string>? datasetkeys, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).epochyear'></a>

`epochyear` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int16](https://learn.microsoft.com/en-us/dotnet/api/system.int16 'System\.Int16')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The imagery epoch to evaluate, or null for the latest epoch labelled in the area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).datasetkeys'></a>

`datasetkeys` [System\.Collections\.Generic\.List&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')

The open building datasets to compare \(`eubucco`, `overture`, `osm`, `dbsm`, `microsoft`\), or null / empty to evaluate BDOT10k only; blank values are dropped\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetAreaValidationSummaryAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_short_,System.Collections.Generic.List_string_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the upstream body, 400 when a corner is missing or not a number, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with \(400 for an unknown dataset key or an area not initialized yet, 404 for a dataset not imported yet\)\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetBuildingAsync(System.Nullable_int_,string,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetBuildingAsync\(Nullable\<int\>, string, CancellationToken\) Method

Reads a named building with its photo years and the answer already recorded for it\.

Direct mode: reached from the query values the page was opened with, and the only mode that can carry an existing answer - a freshly drawn building has none by construction.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuildingAsync(System.Nullable<int> countyId, string? reference, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetBuildingAsync(System.Nullable_int_,string,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier of the county part the building is filed under; omitted, the service resolves the reference to the lowest part holding it\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetBuildingAsync(System.Nullable_int_,string,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the building to read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetBuildingAsync(System.Nullable_int_,string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the building with its years and any recorded answer, 404 when no such building exists, 400 without a reference, 401 without a session, 503 when the service answered nothing at all, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetImageAsync(System.Nullable_int_,string,System.Nullable_short_,System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetImageAsync\(Nullable\<int\>, string, Nullable\<short\>, CancellationToken\) Method

Reads the orthophoto image of a building for one year, as JPEG bytes\.

The image is requested only for years the years read listed, and a year the service holds no photo for answers 404 here, which the page turns into a hidden card.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetImageAsync(System.Nullable<int> countyId, string? reference, System.Nullable<short> year, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetImageAsync(System.Nullable_int_,string,System.Nullable_short_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier of the county part the building is filed under\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetImageAsync(System.Nullable_int_,string,System.Nullable_short_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetImageAsync(System.Nullable_int_,string,System.Nullable_short_,System.Threading.CancellationToken).year'></a>

`year` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int16](https://learn.microsoft.com/en-us/dotnet/api/system.int16 'System\.Int16')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The photo year to read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetImageAsync(System.Nullable_int_,string,System.Nullable_short_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the image, 404 when there is none, 400 without a reference or year, or 401 without a session\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetRandomAsync(int[],System.Threading.CancellationToken)'></a>

## OrtoDataController\.GetRandomAsync\(int\[\], CancellationToken\) Method

Draws the next building to verify and reads the photo years it holds\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetRandomAsync(int[]? countyIds, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetRandomAsync(int[],System.Threading.CancellationToken).countyIds'></a>

`countyIds` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[\[\]](https://learn.microsoft.com/en-us/dotnet/api/system.array 'System\.Array')

Optional `building_2d` part ids confining the draw; omitted or empty draws from every covered part\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.GetRandomAsync(int[],System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the drawn building with its years, the empty state when nothing unverified remains, 401 without a session, or the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RelayAreaPostAsync(string,System.Threading.CancellationToken)'></a>

## OrtoDataController\.RelayAreaPostAsync\(string, CancellationToken\) Method

Reads this request's raw JSON body and relays it to a GIS Web API POST route verbatim, presenting the session token and mirroring the status that came back\.

The shared body of the two area POST relays ([SetAreaObjectAsync\(CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaObjectAsync(System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController\.SetAreaObjectAsync\(System\.Threading\.CancellationToken\)') and [SetAreaLabelAsync\(CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaLabelAsync(System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDataController\.SetAreaLabelAsync\(System\.Threading\.CancellationToken\)')): the cookie gate first, then a body that must already carry something to relay, then the byte-identical forward of [ResponseRawAsync\(this HttpClient, HttpMethod, string, string, string, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.ResponseRawAsync(thisSystem.Net.Http.HttpClient,System.Net.Http.HttpMethod,string,string,string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.ResponseRawAsync\(this System\.Net\.Http\.HttpClient, System\.Net\.Http\.HttpMethod, string, string, string, System\.Threading\.CancellationToken\)').

```csharp
private System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> RelayAreaPostAsync(string? requestUri, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RelayAreaPostAsync(string,System.Threading.CancellationToken).requestUri'></a>

`requestUri` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The GIS Web API URL to relay to\. This value can be null\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RelayAreaPostAsync(string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken)'></a>

## OrtoDataController\.RemoveAreaObjectAsync\(Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, string, CancellationToken\) Method

Relays the removal of a drawn polygon of a test area and answers with the status the service mirrored\.

The rules are the service's (`DELETE /gis/ortoarea/objects`): only the interpreter who drew the polygon may remove it, and only while no other interpreter has labelled it - 403 and 409 come back as they are, so the page can say which rule refused. The caller's own labels on the polygon go with it.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> RemoveAreaObjectAsync(System.Nullable<double> x_1, System.Nullable<double> y_1, System.Nullable<double> x_2, System.Nullable<double> y_2, string? objectId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the first bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The X coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The Y coordinate of the second bounding\-box corner \(EPSG:2180\), or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).objectId'></a>

`objectId` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The server\-assigned identifier of the polygon, or null when the query carries none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.RemoveAreaObjectAsync(System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with; 400 when a corner or the identifier is missing, 401 without a session, 503 when the service answered nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaLabelAsync(System.Threading.CancellationToken)'></a>

## OrtoDataController\.SetAreaLabelAsync\(CancellationToken\) Method

Relays one object × epoch label of a test area, forwarding the posted body verbatim and answering with the status the service mirrored\.

The state stays the integer code the page sent (0 present, 1 absent, 2 indeterminate) because the body is relayed byte-identically; the interpreter and the observation dates are stamped server-side from the bearer token and the covering sheets, never read from the body.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> SetAreaLabelAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaLabelAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with; 400 for an empty body, 401 without a session, 503 when the service answered nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaObjectAsync(System.Threading.CancellationToken)'></a>

## OrtoDataController\.SetAreaObjectAsync\(CancellationToken\) Method

Relays the creation of a drawn polygon of a test area, forwarding the posted body verbatim and answering with the status the service mirrored\.

The body reaches the service byte-identically ([ResponseRawAsync\(this HttpClient, HttpMethod, string, string, string, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.ResponseRawAsync(thisSystem.Net.Http.HttpClient,System.Net.Http.HttpMethod,string,string,string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.ResponseRawAsync\(this System\.Net\.Http\.HttpClient, System\.Net\.Http\.HttpMethod, string, string, string, System\.Threading\.CancellationToken\)')): nothing the page posts is re-serialized, so the geometry and the identifiers travel exactly as sent, and only the status comes back - the created object with its server-assigned identifier and cell index is re-read from the area items afterwards.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> SetAreaObjectAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetAreaObjectAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with; 400 for an empty body, 401 without a session, 503 when the service answered nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetUserYearBuiltAsync(DiGi.GIS.WebAPI.UI.Classes.UserYearBuiltParameter,System.Threading.CancellationToken)'></a>

## OrtoDataController\.SetUserYearBuiltAsync\(UserYearBuiltParameter, CancellationToken\) Method

Records a reviewer's year built answer for a building, relaying it to the GIS Web API\.

The upstream status is mirrored rather than reinterpreted: 404 is the page's "building not found", 400 the service's own refusal of an incomplete answer, 401 a spent session, and a 500 or 503 a server fault that must not be reported as the caller's mistake.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> SetUserYearBuiltAsync(DiGi.GIS.WebAPI.UI.Classes.UserYearBuiltParameter? userYearBuiltParameter, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetUserYearBuiltAsync(DiGi.GIS.WebAPI.UI.Classes.UserYearBuiltParameter,System.Threading.CancellationToken).userYearBuiltParameter'></a>

`userYearBuiltParameter` [UserYearBuiltParameter](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.UserYearBuiltParameter 'DiGi\.GIS\.WebAPI\.UI\.Classes\.UserYearBuiltParameter')

The submitted answer\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.SetUserYearBuiltAsync(DiGi.GIS.WebAPI.UI.Classes.UserYearBuiltParameter,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') that is empty on success or carries the status the service answered with\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.StartAsync(System.Threading.CancellationToken)'></a>

## OrtoDataController\.StartAsync\(CancellationToken\) Method

Returns the Orto Data verification page\.

The page itself carries no building: its script draws one on load, either the next unverified building or the one named by the `countyid` and `reference` query values it reads itself. The optional repeated `countyids` confines the script's draws to those `building_2d` parts.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> StartAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.StartAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') holding the verification view, a redirect to the sign\-in page without a session or with one that ended, or 503 when the session cannot be checked\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken)'></a>

## OrtoDataController\.YearsAsync\(HttpClient, string, Nullable\<int\>, string, CancellationToken\) Method

Reads the photo years the GIS Web API holds for a building, presenting the session token the read requires\.

Asked with `fallbackbyreference`, so a reference filed under a different county part than the one named still answers with the part that holds it.

```csharp
private static System.Threading.Tasks.Task<System.Collections.Generic.List<short>?> YearsAsync(System.Net.Http.HttpClient httpClient, string? reference, System.Nullable<int> countyId, string? tokenString, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken).httpClient'></a>

`httpClient` [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient')

The HTTP client used for the request\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The reference of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The identifier of the county part the building is filed under\. This value can be null\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken).tokenString'></a>

`tokenString` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The session token to present to the service\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDataController.YearsAsync(System.Net.Http.HttpClient,string,System.Nullable_int_,string,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[System\.Collections\.Generic\.List&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[System\.Int16](https://learn.microsoft.com/en-us/dotnet/api/system.int16 'System\.Int16')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1 'System\.Collections\.Generic\.List\`1')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
The sorted years that hold a photo, or [null](https://docs.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/null 'https://docs\.microsoft\.com/en\-us/dotnet/csharp/language\-reference/keywords/null') when the service answered with none\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController'></a>

## OrtoDatasController Class

Controller providing endpoints for managing and retrieving orthodata and coverage factor information\.

```csharp
public class OrtoDatasController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → OrtoDatasController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.OrtoDatasController(System.Net.Http.IHttpClientFactory)'></a>

## OrtoDatasController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [OrtoDatasController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.OrtoDatasController') class\.

```csharp
public OrtoDatasController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.OrtoDatasController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The HTTP client factory used to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorAsync(int,System.Threading.CancellationToken)'></a>

## OrtoDatasController\.GetEstimatedCoverageFactorAsync\(int, CancellationToken\) Method

Retrieves the estimated orthophoto coverage factor of a single administrative area\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetEstimatedCoverageFactorAsync(int administrativeAreal2DId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorAsync(int,System.Threading.CancellationToken).administrativeAreal2DId'></a>

`administrativeAreal2DId` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorAsync(int,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') with the coverage factor or error status\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorsAsync(System.Collections.Generic.IEnumerable_int_,System.Threading.CancellationToken)'></a>

## OrtoDatasController\.GetEstimatedCoverageFactorsAsync\(IEnumerable\<int\>, CancellationToken\) Method

Retrieves the estimated orthophoto coverage factors of several administrative areas at once\.

The values come back in the order the identifiers were given, which is what lets the page update one progress bar per row without matching anything up.

A value is `null` where the coverage could not be measured, which the API keeps distinct from zero - a county nothing has ever been downloaded for is not a county that is nought per cent covered. Relayed on as null so the page can show it as such rather than drawing an empty bar.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetEstimatedCoverageFactorsAsync(System.Collections.Generic.IEnumerable<int> administrativeAreal2DIds, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorsAsync(System.Collections.Generic.IEnumerable_int_,System.Threading.CancellationToken).administrativeAreal2DIds'></a>

`administrativeAreal2DIds` [System\.Collections\.Generic\.IEnumerable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1 'System\.Collections\.Generic\.IEnumerable\`1')

The unique identifiers of the administrative areas\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetEstimatedCoverageFactorsAsync(System.Collections.Generic.IEnumerable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') with the list of coverage factor values or error status\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## OrtoDatasController\.GetItemByReferenceAsync\(string, Nullable\<int\>, CancellationToken\) Method

Retrieves orthodata and building 2D reference information based on a provided reference and optional county ID\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByReferenceAsync(string reference, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference string for the item\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier for the county\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.OrtoDatasController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation\. The task result contains an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') representing the partial view or error response\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController'></a>

## SolarController Class

Solar calculations for the 3D viewers: the sun position for the Lighting panel, and the annual solar radiation on the external walls and roofs of one building, calculated on this host's CPU with DiGi\.Solar over one EPW year, with the building itself and its neighbours casting shade\.

The radiation is shown by the "Solar radiation" panel of the Building Viewer (DiGi.GIS.WebAPI.UI#66): [GetViewByBuildingModelIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetViewByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)') and [GetJobView\(Guid\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJobView(System.Guid) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetJobView\(System\.Guid\)') answer a [SolarRadiationViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarRadiationViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarRadiationViewModel') that recolours the receiving surfaces of the scene already loaded, so no scene of its own is streamed.

The radiation routes answer the same refusals: 400 for a neighbour radius outside (0, [SolarSurroundingRadiusMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSurroundingRadiusMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSurroundingRadiusMax')], 204 when the building or its weather file is not found, 422 when the building cannot be located or has no closed external envelope, 413 above [SolarReceiverCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarReceiverCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarReceiverCountMax') receiving surfaces or [SolarCasterTriangleCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarCasterTriangleCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarCasterTriangleCountMax') caster triangles, 502 when the neighbours cannot be read, 503 with `Retry-After` when the solve gate stays busy for [SolarSolveGateWaitSeconds](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSolveGateWaitSeconds 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSolveGateWaitSeconds') seconds, and 499 / 504 / 500 for a client cancel, an upstream timeout and any other failure.

<b>Stored results</b> (DiGi.GIS.WebAPI.UI#73): before any neighbour is fetched, the routes read the result stored for the building model, the rounded radius ([DiGi\.GIS\.Analytical\.Solar\.Query\.SolarRadiusKey\(System\.Double\)](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.analytical.solar.query.solarradiuskey#digi-gis-analytical-solar-query-solarradiuskey(system-double) 'DiGi\.GIS\.Analytical\.Solar\.Query\.SolarRadiusKey\(System\.Double\)')) and [DiGi\.GIS\.Analytical\.Solar\.Constants\.Default\.SolarSolverVersion](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.analytical.solar.constants.default.solarsolverversion 'DiGi\.GIS\.Analytical\.Solar\.Constants\.Default\.SolarSolverVersion'). A summary stored for the same EPW file is answered as it is; one for another weather source is rebuilt from its stored shading factors; either way nothing is solved and no ceiling applies, and the job route answers 200 with the view instead of queuing a job. Otherwise the building is solved as before and, when the request carries the [UserTokenCookieName](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.UserTokenCookieName 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.UserTokenCookieName') cookie, its result is stored on behalf of that user; a failed save is logged and never fails the response. The view says which of these happened ([Source](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarRadiationViewModel.Source 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarRadiationViewModel\.Source'), [Saved](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarRadiationViewModel.Saved 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarRadiationViewModel\.Saved')).

Buildings above those ceilings are calculated as background jobs (`solar/jobs`, DiGi.GIS.WebAPI.UI#60): the POST runs the same checks with the job ceilings ([SolarJobReceiverCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarJobReceiverCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarJobReceiverCountMax'), [SolarJobCasterTriangleCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarJobCasterTriangleCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarJobCasterTriangleCountMax')), queues the prepared calculation and answers 202, or 503 with `Retry-After` when [SolarJobQueueLengthMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarJobQueueLengthMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarJobQueueLengthMax') jobs are already waiting. The job routes answer 404 for an unknown or expired job and 409 for results of a job that has not completed.

```csharp
public class SolarController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → SolarController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolarController(System.Net.Http.IHttpClientFactory,System.Threading.SemaphoreSlim,DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.SolarController_)'></a>

## SolarController\(IHttpClientFactory, SemaphoreSlim, SolarJobQueue, ILogger\<SolarController\>\) Constructor

Initializes a new instance of the [SolarController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController') class\.

```csharp
public SolarController(System.Net.Http.IHttpClientFactory httpClientFactory, System.Threading.SemaphoreSlim semaphoreSlim, DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue solarJobQueue, Microsoft.Extensions.Logging.ILogger<DiGi.GIS.WebAPI.UI.Controllers.SolarController> logger);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolarController(System.Net.Http.IHttpClientFactory,System.Threading.SemaphoreSlim,DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.SolarController_).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolarController(System.Net.Http.IHttpClientFactory,System.Threading.SemaphoreSlim,DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.SolarController_).semaphoreSlim'></a>

`semaphoreSlim` [System\.Threading\.SemaphoreSlim](https://learn.microsoft.com/en-us/dotnet/api/system.threading.semaphoreslim 'System\.Threading\.SemaphoreSlim')

The gate shared by every solar radiation solve on this host, registered under [SolarSolveGateKey](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSolveGateKey 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSolveGateKey')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolarController(System.Net.Http.IHttpClientFactory,System.Threading.SemaphoreSlim,DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.SolarController_).solarJobQueue'></a>

`solarJobQueue` [SolarJobQueue](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue 'DiGi\.GIS\.WebAPI\.UI\.Classes\.SolarJobQueue')

The background solar radiation jobs of this host\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolarController(System.Net.Http.IHttpClientFactory,System.Threading.SemaphoreSlim,DiGi.GIS.WebAPI.UI.Classes.SolarJobQueue,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.SolarController_).logger'></a>

`logger` [Microsoft\.Extensions\.Logging\.ILogger&lt;](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.logging.ilogger-1 'Microsoft\.Extensions\.Logging\.ILogger\`1')[SolarController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.logging.ilogger-1 'Microsoft\.Extensions\.Logging\.ILogger\`1')

The logger receiving one line per solar radiation request\.
### Properties

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.SolveGateWait'></a>

## SolarController\.SolveGateWait Property

Gets or sets how long a synchronous request waits for the solve gate before it is refused with a 503; [SolarSolveGateWaitSeconds](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSolveGateWaitSeconds 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSolveGateWaitSeconds') outside the tests\.

```csharp
internal System.TimeSpan SolveGateWait { internal get; internal set; }
```

#### Property Value
[System\.TimeSpan](https://learn.microsoft.com/en-us/dotnet/api/system.timespan 'System\.TimeSpan')
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.DeleteJob(System.Guid)'></a>

## SolarController\.DeleteJob\(Guid\) Method

Cancels a background solar radiation job: a queued job is never calculated; a running calculation cannot be interrupted, so it finishes and its results are discarded\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult DeleteJob(System.Guid jobId);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.DeleteJob(System.Guid).jobId'></a>

`jobId` [System\.Guid](https://learn.microsoft.com/en-us/dotnet/api/system.guid 'System\.Guid')

The unique identifier of the job\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
204; 404 when the job is unknown or has expired\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJob(System.Guid)'></a>

## SolarController\.GetJob\(Guid\) Method

Gets the state of a background solar radiation job: its status, its place in the queue, the seconds spent in its current state and, for a failed job, the error text\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetJob(System.Guid jobId);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJob(System.Guid).jobId'></a>

`jobId` [System\.Guid](https://learn.microsoft.com/en-us/dotnet/api/system.guid 'System\.Guid')

The unique identifier of the job\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
200 with the [SolarJobViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarJobViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarJobViewModel') of the job; 404 when it is unknown or has expired\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJobResult(System.Guid)'></a>

## SolarController\.GetJobResult\(Guid\) Method

Gets the results of a completed background solar radiation job, in the shape of [GetRadiationByBuildingModelIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetRadiationByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)')\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetJobResult(System.Guid jobId);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJobResult(System.Guid).jobId'></a>

`jobId` [System\.Guid](https://learn.microsoft.com/en-us/dotnet/api/system.guid 'System\.Guid')

The unique identifier of the job\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
The results as DiGi JSON; 409 when the job has not completed; 404 when it is unknown or has expired\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJobView(System.Guid)'></a>

## SolarController\.GetJobView\(Guid\) Method

Gets the results of a completed background solar radiation job in the shape of [GetViewByBuildingModelIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetViewByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)'), built from the stored results without solving again\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetJobView(System.Guid jobId);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetJobView(System.Guid).jobId'></a>

`jobId` [System\.Guid](https://learn.microsoft.com/en-us/dotnet/api/system.guid 'System\.Guid')

The unique identifier of the job\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
200 with the [SolarRadiationViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarRadiationViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarRadiationViewModel'); 409 when the job has not completed; 404 when it is unknown or has expired\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## SolarController\.GetRadiationByBuildingModelIdAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Calculates the annual solar radiation on the external walls and roofs of a building: one [SurfaceSolarRadiationResult](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.SurfaceSolarRadiationResult 'DiGi\.GIS\.WebAPI\.UI\.Classes\.SurfaceSolarRadiationResult') per receiving surface, over one EPW year, with the building itself and its neighbours within [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetRadiationByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') casting shade\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetRadiationByBuildingModelIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The neighbour radius in metres, measured from the edge of the footprint; omitted means [SolarSurroundingRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSurroundingRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSurroundingRadius')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
The results as DiGi JSON \(`Core.Convert.ToSystem_String`, readable by `Core.Convert.ToDiGi`\), or one of the refusals listed on [SolarController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetSunDirection(double,double,string,double)'></a>

## SolarController\.GetSunDirection\(double, double, string, double\) Method

\[TEMPORARY\] Calculates the sun position for a world location and a local date and time, for the 3D viewer Lighting panel\.

Hosted locally until a DiGi.Solar backed endpoint is available on the central GIS Web API. The route contract (solar/sundirection) is final - when the central endpoint exists this action becomes a proxy like the other actions in this project, and the consuming frontend (gltf-viewer.js) stays unchanged.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetSunDirection(double x, double y, string? date, double hour);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetSunDirection(double,double,string,double).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate in the EPSG:2180 coordinate system \[m\]\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetSunDirection(double,double,string,double).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate in the EPSG:2180 coordinate system \[m\]\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetSunDirection(double,double,string,double).date'></a>

`date` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The local calendar date in the yyyy\-MM\-dd format\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetSunDirection(double,double,string,double).hour'></a>

`hour` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The local time of day as a decimal hour in the 0\-24 range\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
JSON with the true solar angles: azimuth \[deg\] \(0 = north, clockwise\) and altitude \[deg\] above the horizon \(negative at night\)\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## SolarController\.GetViewByBuildingModelIdAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Calculates the annual solar radiation on the external walls and roofs of a building, like [GetRadiationByBuildingModelIdAsync\(long, Nullable&lt;int&gt;, Nullable&lt;double&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetRadiationByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController\.GetRadiationByBuildingModelIdAsync\(long, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)'), and answers it in the shape the Building Viewer's "Solar radiation" panel applies to its scene in place: one [SolarSurfaceViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarSurfaceViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarSurfaceViewModel') per receiving surface, referenced exactly like the node of its component on `buildingmodel/buildingmodelbyid` \(root `PostgreSQL.Create.Reference(buildingModel, null, countyId)`\), with its irradiation colour and its [SurfaceSolarRadiationResult](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.SurfaceSolarRadiationResult 'DiGi\.GIS\.WebAPI\.UI\.Classes\.SurfaceSolarRadiationResult')\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetViewByBuildingModelIdAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The neighbour radius in metres, measured from the edge of the footprint; omitted means [SolarSurroundingRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSurroundingRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSurroundingRadius')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.GetViewByBuildingModelIdAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
200 with the [SolarRadiationViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarRadiationViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarRadiationViewModel'), or one of the refusals listed on [SolarController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.PostJobAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## SolarController\.PostJobAsync\(long, Nullable\<int\>, Nullable\<double\>, CancellationToken\) Method

Queues the annual solar radiation of a building as a background job, for buildings above the synchronous ceilings\. The building, its neighbours and its weather are fetched and checked in this request, with the job ceilings \([SolarJobReceiverCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarJobReceiverCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarJobReceiverCountMax'), [SolarJobCasterTriangleCountMax](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarJobCasterTriangleCountMax 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarJobCasterTriangleCountMax')\), so every refusal is immediate; the solve runs later, one job at a time, behind the gate shared with the synchronous routes\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> PostJobAsync(long id, System.Nullable<int> countyId, System.Nullable<double> radius, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.PostJobAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')

The unique identifier of the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.PostJobAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional unique identifier of the county associated with the building\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.PostJobAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The neighbour radius in metres, measured from the edge of the footprint; omitted means [SolarSurroundingRadius](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.SolarSurroundingRadius 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.SolarSurroundingRadius')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.SolarController.PostJobAsync(long,System.Nullable_int_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation; it does not reach the queued job\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
202 with the [SolarJobViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.SolarJobViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.SolarJobViewModel') of the job and its `Location` \(`solar/jobs/{jobId}`\); 503 with `Retry-After` when the queue is full; otherwise one of the refusals listed on [SolarController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.SolarController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.SolarController')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController'></a>

## TerrainController Class

Provides the terrain feature: the ground surface of an area as a [DiGi\.Geometry\.Spatial\.Classes\.Mesh3D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.spatial.classes.mesh3d 'DiGi\.Geometry\.Spatial\.Classes\.Mesh3D'), as a binary glTF payload and as a 3D viewer page\.

The surface itself is reconstructed by the GIS Web API terrain endpoints (gis/terrain) from the elevation points stored per county; this controller only relays them, so the query limits (maximum radius, mesh edge length, tolerance defaults) stay owned by that service and cannot drift here.

Every surface returned here is a two-and-a-half dimensional height field: exactly one elevation per plan position. It models ground, and cannot express a vertical face, an overhang or a canopy.

```csharp
public class TerrainController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → TerrainController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.TerrainController(System.Net.Http.IHttpClientFactory)'></a>

## TerrainController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [TerrainController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController') class\.

```csharp
public TerrainController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.TerrainController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.BoundingBoxName(double,double,double,double)'></a>

## TerrainController\.BoundingBoxName\(double, double, double, double\) Method

Builds the name of a rectangular terrain area, used as the scene name and as the viewer page title\.

```csharp
private static string BoundingBoxName(double x_1, double y_1, double x_2, double y_2);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.BoundingBoxName(double,double,double,double).x_1'></a>

`x_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.BoundingBoxName(double,double,double,double).y_1'></a>

`y_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.BoundingBoxName(double,double,double,double).x_2'></a>

`x_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.BoundingBoxName(double,double,double,double).y_2'></a>

`y_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

#### Returns
[System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')  
The name of the area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_)'></a>

## TerrainController\.Circle2D\(double, double, Nullable\<double\>, Nullable\<double\>\) Method

Builds the circular area a request asked for, resolving the radius from either the radius or the diameter\.

An area that cannot be served (a coordinate or a radius that is not a usable number) is built all the same and rejected afterwards by [TerrainRequestUri\(this Circle2D, Nullable&lt;double&gt;\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.TerrainRequestUri(thisDiGi.Geometry.Planar.Classes.Circle2D,System.Nullable_double_) 'DiGi\.GIS\.WebAPI\.UI\.Query\.TerrainRequestUri\(this DiGi\.Geometry\.Planar\.Classes\.Circle2D, System\.Nullable\<double\>\)'), so what a terrain request may ask for is decided in one place.

```csharp
private static DiGi.Geometry.Planar.Classes.Circle2D Circle2D(double x, double y, System.Nullable<double> radius, System.Nullable<double> diameter);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search radius in metres\. Optional when [diameter](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).diameter 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.Circle2D\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>\)\.diameter') is supplied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).diameter'></a>

`diameter` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search diameter in metres, used only when [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Circle2D(double,double,System.Nullable_double_,System.Nullable_double_).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.Circle2D\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>\)\.radius') is absent\.

#### Returns
[DiGi\.Geometry\.Planar\.Classes\.Circle2D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.planar.classes.circle2d 'DiGi\.Geometry\.Planar\.Classes\.Circle2D')  
The requested area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_)'></a>

## TerrainController\.CircleName\(double, double, Nullable\<double\>, Nullable\<double\>\) Method

Builds the name of a circular terrain area, used as the scene name and as the viewer page title\.

```csharp
private static string CircleName(double x, double y, System.Nullable<double> radius, System.Nullable<double> diameter);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search radius in metres\. Optional when [diameter](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).diameter 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.CircleName\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>\)\.diameter') is supplied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).diameter'></a>

`diameter` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search diameter in metres, used only when [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.CircleName(double,double,System.Nullable_double_,System.Nullable_double_).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.CircleName\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>\)\.radius') is absent\.

#### Returns
[System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')  
The name of the area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## TerrainController\.GetGLBMesh3DByBoundingBoxAsync\(double, double, double, double, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the terrain surface inside an axis aligned bounding box and streams it as a binary glTF \(\.glb\) payload for the 3D viewer\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetGLBMesh3DByBoundingBoxAsync(double x_1, double y_1, double x_2, double y_2, System.Nullable<double> tolerance, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).tolerance'></a>

`tolerance` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

An optional tolerance for the spatial query, in metres\. When omitted the terrain service applies its own default\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## TerrainController\.GetGLBMesh3DByCircleAsync\(double, double, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the terrain surface inside a circle and streams it as a binary glTF \(\.glb\) payload for the 3D viewer\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetGLBMesh3DByCircleAsync(double x, double y, System.Nullable<double> radius, System.Nullable<double> diameter, System.Nullable<double> tolerance, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search radius in metres\. Optional when [diameter](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).diameter 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetGLBMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.diameter') is supplied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).diameter'></a>

`diameter` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search diameter in metres, used only when [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetGLBMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') is absent\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).tolerance'></a>

`tolerance` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

An optional tolerance for the spatial query, in metres\. When omitted the terrain service applies its own default\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetGLBMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## TerrainController\.GetMesh3DByBoundingBoxAsync\(double, double, double, double, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the terrain surface inside an axis aligned bounding box given by two opposite corners\.

Corner order does not matter.

A terrain payload is optional by contract: when the area holds no stored elevation points, or the terrain service cannot answer, the response is 204 rather than an error - see [TerrainJsonAsync\(this HttpClient, string, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.TerrainJsonAsync(thisSystem.Net.Http.HttpClient,string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.TerrainJsonAsync\(this System\.Net\.Http\.HttpClient, string, System\.Threading\.CancellationToken\)').

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetMesh3DByBoundingBoxAsync(double x_1, double y_1, double x_2, double y_2, System.Nullable<double> tolerance, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).x_1'></a>

`x_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).y_1'></a>

`y_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).x_2'></a>

`x_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).y_2'></a>

`y_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).tolerance'></a>

`tolerance` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

An optional tolerance for the spatial query, in metres\. When omitted the terrain service applies its own default\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByBoundingBoxAsync(double,double,double,double,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') carrying the [DiGi\.Geometry\.Spatial\.Classes\.Mesh3D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.spatial.classes.mesh3d 'DiGi\.Geometry\.Spatial\.Classes\.Mesh3D') as JSON\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken)'></a>

## TerrainController\.GetMesh3DByCircleAsync\(double, double, Nullable\<double\>, Nullable\<double\>, Nullable\<double\>, CancellationToken\) Method

Asynchronously retrieves the terrain surface inside a circle centred on the given plan coordinate\.

Either [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') or [diameter](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).diameter 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.diameter') must be supplied; [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') wins when both are.

A terrain payload is optional by contract: when the area holds no stored elevation points, or the terrain service cannot answer, the response is 204 rather than an error - see [TerrainJsonAsync\(this HttpClient, string, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.TerrainJsonAsync(thisSystem.Net.Http.HttpClient,string,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.TerrainJsonAsync\(this System\.Net\.Http\.HttpClient, string, System\.Threading\.CancellationToken\)').

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetMesh3DByCircleAsync(double x, double y, System.Nullable<double> radius, System.Nullable<double> diameter, System.Nullable<double> tolerance, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).x'></a>

`x` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).y'></a>

`y` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the centre, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius'></a>

`radius` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search radius in metres\. Optional when [diameter](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).diameter 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.diameter') is supplied\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).diameter'></a>

`diameter` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The search diameter in metres, used only when [radius](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).radius 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TerrainController\.GetMesh3DByCircleAsync\(double, double, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Nullable\<double\>, System\.Threading\.CancellationToken\)\.radius') is absent\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).tolerance'></a>

`tolerance` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

An optional tolerance for the spatial query, in metres\. When omitted the terrain service applies its own default\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetMesh3DByCircleAsync(double,double,System.Nullable_double_,System.Nullable_double_,System.Nullable_double_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') carrying the [DiGi\.Geometry\.Spatial\.Classes\.Mesh3D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.spatial.classes.mesh3d 'DiGi\.Geometry\.Spatial\.Classes\.Mesh3D') as JSON\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByBoundingBox(double,double,double,double)'></a>

## TerrainController\.GetTerrainByBoundingBox\(double, double, double, double\) Method

Renders the 3D viewer page for the terrain inside an axis aligned bounding box\. The page itself carries no geometry; the viewer streams the binary glTF payload from the glb endpoint\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetTerrainByBoundingBox(double x_1, double y_1, double x_2, double y_2);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByBoundingBox(double,double,double,double).x_1'></a>

`x_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByBoundingBox(double,double,double,double).y_1'></a>

`y_1` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the first corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByBoundingBox(double,double,double,double).x_2'></a>

`x_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByBoundingBox(double,double,double,double).y_2'></a>

`y_2` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the second corner, in PL\-1992 \(EPSG:2180\) metres\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the glTF scene view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByCircle(double,double,double)'></a>

## TerrainController\.GetTerrainByCircle\(double, double, double\) Method

Renders the 3D viewer page for the terrain inside a circle\. The page itself carries no geometry; the viewer streams the binary glTF payload from the glb endpoint\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult GetTerrainByCircle(double centerX, double centerY, double radius);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByCircle(double,double,double).centerX'></a>

`centerX` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The X coordinate of the centre of the requested area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByCircle(double,double,double).centerY'></a>

`centerY` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The Y coordinate of the centre of the requested area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GetTerrainByCircle(double,double,double).radius'></a>

`radius` [System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')

The radius of the requested area in metres\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the glTF scene view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GLBResultAsync(string,string,DiGi.Geometry.Spatial.Classes.Point3D,System.Threading.CancellationToken)'></a>

## TerrainController\.GLBResultAsync\(string, string, Point3D, CancellationToken\) Method

Converts the terrain surface behind the given request into a batched [DiGi\.GLTF\.Classes\.GLTFScene](https://learn.microsoft.com/en-us/dotnet/api/digi.gltf.classes.gltfscene 'DiGi\.GLTF\.Classes\.GLTFScene') and renders it as a binary glTF \(\.glb\) response body\.

Missing terrain is answered with 204 at every step. The viewer treats an empty payload as "nothing to draw" and keeps the rest of the page working, so a request for an area the terrain store does not cover yet degrades instead of failing.

```csharp
private System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GLBResultAsync(string requestUri, string name, DiGi.Geometry.Spatial.Classes.Point3D referencePoint, System.Threading.CancellationToken cancellationToken);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GLBResultAsync(string,string,DiGi.Geometry.Spatial.Classes.Point3D,System.Threading.CancellationToken).requestUri'></a>

`requestUri` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The terrain service URL to read the surface from\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GLBResultAsync(string,string,DiGi.Geometry.Spatial.Classes.Point3D,System.Threading.CancellationToken).name'></a>

`name` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The name given to the scene and to its single node\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GLBResultAsync(string,string,DiGi.Geometry.Spatial.Classes.Point3D,System.Threading.CancellationToken).referencePoint'></a>

`referencePoint` [DiGi\.Geometry\.Spatial\.Classes\.Point3D](https://learn.microsoft.com/en-us/dotnet/api/digi.geometry.spatial.classes.point3d 'DiGi\.Geometry\.Spatial\.Classes\.Point3D')

The world point the scene is translated to a local origin around\. The centre of the requested area, matching what the building scenes use, so a terrain scene and a building scene of the same area share one local origin\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.GLBResultAsync(string,string,DiGi.Geometry.Spatial.Classes.Point3D,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file, or a no content status\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TerrainController.Start()'></a>

## TerrainController\.Start\(\) Method

Initializes and returns the start view of the terrain feature\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result that renders the starting view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController'></a>

## TypologyController Class

Provides the Typology definition feature: the page where a building typology is defined as a chain of building\-data columns with rule types, ranges and colors\.

The column catalog, the building data and the area geometry are read from the GIS Web API. The solve runs here: `POST /typology/buildings` joins the building data to the definition and classifies it with DiGi.Typology.Visual, because the per-building DTO the view draws is shaped for this page. An upstream solve was considered and rejected (DiGi.GIS.WebAPI.UI#29): the cost is the database reading the building data, which moving the classification does not reduce.

```csharp
public class TypologyController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → TypologyController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.TypologyController(System.Net.Http.IHttpClientFactory,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.TypologyController_)'></a>

## TypologyController\(IHttpClientFactory, ILogger\<TypologyController\>\) Constructor

Initializes a new instance of the [TypologyController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController') class\.

```csharp
public TypologyController(System.Net.Http.IHttpClientFactory httpClientFactory, Microsoft.Extensions.Logging.ILogger<DiGi.GIS.WebAPI.UI.Controllers.TypologyController> logger);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.TypologyController(System.Net.Http.IHttpClientFactory,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.TypologyController_).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') the feature's data actions use to create [System\.Net\.Http\.HttpClient](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.httpclient 'System\.Net\.Http\.HttpClient') instances\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.TypologyController(System.Net.Http.IHttpClientFactory,Microsoft.Extensions.Logging.ILogger_DiGi.GIS.WebAPI.UI.Controllers.TypologyController_).logger'></a>

`logger` [Microsoft\.Extensions\.Logging\.ILogger&lt;](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.logging.ilogger-1 'Microsoft\.Extensions\.Logging\.ILogger\`1')[TypologyController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.logging.ilogger-1 'Microsoft\.Extensions\.Logging\.ILogger\`1')

The logger the solve action reports each county part's page count and row count to \(issue \#22 Definition of Done: "upstream page count logged per part"\)\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.AreaViewAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken)'></a>

## TypologyController\.AreaViewAsync\(int, string, Nullable\<AdministrativeArealType\>, CancellationToken\) Method

Renders the Typology area view the Load modal redirects to: the colour\-coded building typology of one administrative area, with the area context \(name, type, code, id\) in the Administrative Area card\.

The type is bound nullable and rejected when absent: a non-nullable [DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType') binding keeps `Country` for an omitted parameter, because the `Undefined` sentinel is -1 and not 0 - see Coding - WebAPI Contracts, section 2.

The name is the one thing the query does not carry; it is read by the identifier, and a lookup that answers nothing leaves it blank rather than failing the page.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> AreaViewAsync(int id, string? code=null, System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.AreaViewAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the selected administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.AreaViewAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The optional code of the selected administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.AreaViewAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The type of the selected administrative area, as the integer the Load modal carried\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.AreaViewAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') that renders the view, or a 400 Bad Request response when the identifier or the area type is missing\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ChooseRepresentativeAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyRepresentativeParameter,System.Threading.CancellationToken)'></a>

## TypologyController\.ChooseRepresentativeAsync\(TypologyRepresentativeParameter, CancellationToken\) Method

Chooses the representative building of a typology node: the real building most typical of the node over the parameters of the definition's levels, with the dimensions of the synthetic archetype derived from it\.

The node's buildings come with the request, as the area view already holds them from the solve, so the area is not solved again. Their building data is read by reference from the GIS Web API, grouped by county part ([DiGi\.GIS\.WebAPI\.UI\.Query\.BuildingDataTableByReferencesAsync\(System\.Net\.Http\.HttpClient,System\.Collections\.Generic\.IEnumerable\{System\.ValueTuple\{System\.String,System\.Int32\}\},System\.Collections\.Generic\.List\{System\.String\},System\.Int32,System\.Threading\.CancellationToken\)](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.webapi.ui.query.buildingdatatablebyreferencesasync#digi-gis-webapi-ui-query-buildingdatatablebyreferencesasync(system-net-http-httpclient-system-collections-generic-ienumerable{system-valuetuple{system-string-system-int32}}-system-collections-generic-list{system-string}-system-int32-system-threading-cancellationtoken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.BuildingDataTableByReferencesAsync\(System\.Net\.Http\.HttpClient,System\.Collections\.Generic\.IEnumerable\{System\.ValueTuple\{System\.String,System\.Int32\}\},System\.Collections\.Generic\.List\{System\.String\},System\.Int32,System\.Threading\.CancellationToken\)')). The choice is made by [TypologyRepresentativeViewModel\(this Table, TypologyDefinitionParameter, IEnumerable&lt;Column&gt;\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Create.TypologyRepresentativeViewModel(thisDiGi.Core.IO.Table.Classes.Table,DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Collections.Generic.IEnumerable_DiGi.PostgreSQL.Table.Classes.Column_) 'DiGi\.GIS\.WebAPI\.UI\.Create\.TypologyRepresentativeViewModel\(this DiGi\.Core\.IO\.Table\.Classes\.Table, DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologyDefinitionParameter, System\.Collections\.Generic\.IEnumerable\<DiGi\.PostgreSQL\.Table\.Classes\.Column\>\)'): the medoid over the definition's columns, the modal category first.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> ChooseRepresentativeAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyRepresentativeParameter? typologyRepresentativeParameter, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ChooseRepresentativeAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyRepresentativeParameter,System.Threading.CancellationToken).typologyRepresentativeParameter'></a>

`typologyRepresentativeParameter` [TypologyRepresentativeParameter](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.TypologyRepresentativeParameter 'DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologyRepresentativeParameter')

The request body: the definition the node was solved with and the node's buildings\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ChooseRepresentativeAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyRepresentativeParameter,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the representative, a 400 Bad Request response for a request without a definition or buildings or with a rejected definition, a 404 Not Found response when no building of the node carries the data to be chosen, a 413 Payload Too Large response above [RepresentativeBuildingCeiling](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.RepresentativeBuildingCeiling 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.RepresentativeBuildingCeiling') buildings, or a 503 Service Unavailable response when the column catalog or the building data cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ExportDefinitionAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Threading.CancellationToken)'></a>

## TypologyController\.ExportDefinitionAsync\(TypologyDefinitionParameter, CancellationToken\) Method

Turns the page state of the Typology definition page into its document: the DiGi JSON of a [DiGi\.Typology\.Visual\.Classes\.VisualColumnTypologyFilter](https://learn.microsoft.com/en-us/dotnet/api/digi.typology.visual.classes.visualcolumntypologyfilter 'DiGi\.Typology\.Visual\.Classes\.VisualColumnTypologyFilter') chain, which is what the page downloads on Export and what [ValidateDefinitionAsync\(JsonObject, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ValidateDefinitionAsync(System.Text.Json.Nodes.JsonObject,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.ValidateDefinitionAsync\(System\.Text\.Json\.Nodes\.JsonObject, System\.Threading\.CancellationToken\)') reads back on Import\.

The state is resolved against the live column catalog and checked by [TypologyDefinitionErrors\(this TypologyDefinitionParameter, IEnumerable&lt;Column&gt;\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.TypologyDefinitionErrors(thisDiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Collections.Generic.IEnumerable_DiGi.PostgreSQL.Table.Classes.Column_) 'DiGi\.GIS\.WebAPI\.UI\.Query\.TypologyDefinitionErrors\(this DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologyDefinitionParameter, System\.Collections\.Generic\.IEnumerable\<DiGi\.PostgreSQL\.Table\.Classes\.Column\>\)'); the document is composed here so that the browser never spells a `_type` or an appearance key. Unlike the read actions above, a rejected state answers 400 with the error list as a JSON string array - the page shows it as it is - because the visitor can act on it; an unreachable catalog is not the visitor's fault and answers 503.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> ExportDefinitionAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter? typologyDefinitionParameter, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ExportDefinitionAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Threading.CancellationToken).typologyDefinitionParameter'></a>

`typologyDefinitionParameter` [TypologyDefinitionParameter](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter 'DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologyDefinitionParameter')

The page state, as `typology.js` holds it\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ExportDefinitionAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the document as JSON, a 400 Bad Request response carrying the error list, or a 503 Service Unavailable response when the column catalog cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetBuildingCountAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetBuildingCountAsync\(int, string, Nullable\<AdministrativeArealType\>, CancellationToken\) Method

Answers the pre\-flight of a Typology solve: how many buildings the solve of an area reads, from how many county parts, against which ceiling \- known in a fraction of a second, so the area view can say what the solve is waiting for \(DiGi\.GIS\.WebAPI\.UI\#29, B1\)\.

The same resolution and count [SolveBuildingsAsync\(TypologySolveParameter, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.SolveBuildingsAsync(DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.SolveBuildingsAsync\(DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologySolveParameter, System\.Threading\.CancellationToken\)') runs before it reads a page ([CountyPartIdsAsync\(this HttpClient, string, AdministrativeArealType, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.CountyPartIdsAsync(thisSystem.Net.Http.HttpClient,string,DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.CountyPartIdsAsync\(this System\.Net\.Http\.HttpClient, string, DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType, System\.Threading\.CancellationToken\)'), then one `countbycountyid` per part). A municipality or subdivision is clipped to its polygon after the read, so its count is the count of its county parts - an upper bound, flagged by `clipped`. A country is not counted (`count` null): the solve refuses it outright. An area that names no parts counts 0.

[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType') is bound nullable and rejected when absent (Coding - WebAPI Contracts, section 2).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetBuildingCountAsync(int id, string? code, System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetBuildingCountAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetBuildingCountAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The code of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetBuildingCountAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The type of the administrative area, as the integer the area view carries\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetBuildingCountAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing a [TypologyAreaCountViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.TypologyAreaCountViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.TypologyAreaCountViewModel'), a 400 Bad Request response for a missing identifier or type, or a missing code for any area but the country, or a 503 Service Unavailable response when the parts or their counts cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetChildAreasAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetChildAreasAsync\(int, string, Nullable\<AdministrativeArealType\>, CancellationToken\) Method

Lists the areas one level below an area too large for a Typology solve \- a voivodeship's counties with their building counts, or the country's voivodeships \- so the area view can offer a smaller area instead of the 413 \(DiGi\.GIS\.WebAPI\.UI\#29, B2\)\.

See [ChildAreasAsync\(this HttpClient, string, AdministrativeArealType, CancellationToken\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.ChildAreasAsync(thisSystem.Net.Http.HttpClient,string,DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Query\.ChildAreasAsync\(this System\.Net\.Http\.HttpClient, string, DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType, System\.Threading\.CancellationToken\)') for the grouping of multi-part areas, the counts and the order. The parameters are those of the area view, so the page passes its own query through.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetChildAreasAsync(int id, string? code, System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetChildAreasAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).id'></a>

`id` [System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')

The unique identifier of the administrative area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetChildAreasAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The code of the administrative area; required for a voivodeship\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetChildAreasAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The type of the administrative area: a voivodeship or the country\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetChildAreasAsync(int,string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the list of [TypologyChildAreaViewModel](DiGi.GIS.WebAPI.UI.ViewModels.md#DiGi.GIS.WebAPI.UI.ViewModels.TypologyChildAreaViewModel 'DiGi\.GIS\.WebAPI\.UI\.ViewModels\.TypologyChildAreaViewModel'), a 400 Bad Request response for a missing identifier, a type other than voivodeship or country, or a voivodeship without a code, or a 503 Service Unavailable response when the areas cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetColumnsAsync(System.Threading.CancellationToken)'></a>

## TypologyController\.GetColumnsAsync\(CancellationToken\) Method

Retrieves the building\-data columns available for typology grouping, sorted alphabetically by name\.

Status-preserving rather than the collapsing catalog read: an upstream failure is a 502 and a service that answered nothing at all is a 503, so the page's outcome can name the cause instead of reading a fault as an empty catalog (issue #40).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetColumnsAsync(System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetColumnsAsync(System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the sorted column list, a 204 No Content response when the upstream answers no columns, a 502 Bad Gateway response when the upstream answers a failure, or a 503 Service Unavailable response when it answers nothing at all\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetCountyIdsAsync(string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetCountyIdsAsync\(string, Nullable\<AdministrativeArealType\>, CancellationToken\) Method

Resolves the administrative area selected in the Load Area modal into the county part identifiers that scope a "Load values" request of the Column Properties section\.

The upstream `gis/BuildingData/uniquevalues` filters by a single county part id, so the page loads a county at a time and unions the answers. A county code maps to one id per polygon part (18 codes have several - see `Coding - GIS Administrative Data.md`), so a county resolves through `idsbycode` rather than the single id the modal row carries. A municipality or subdivision resolves to the parts of its parent county (a TERYT municipality code carries the county code as its first four characters), so its values are a superset - the upstream endpoint cannot narrow below a county. A voivodeship resolves to every county whose code starts with the voivodeship code. A country resolves to an empty list, which the page reads as the whole table.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetCountyIdsAsync(string code, System.Nullable<DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType> administrativeArealType, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetCountyIdsAsync(string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).code'></a>

`code` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The administrative code of the selected area\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetCountyIdsAsync(string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).administrativeArealType'></a>

`administrativeArealType` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The type of the selected area, bound as nullable so an omitted value is refused rather than read as [DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType\.Country](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype.country 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType\.Country')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetCountyIdsAsync(string,System.Nullable_DiGi.GIS.PostgreSQL.Enums.AdministrativeArealType_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the JSON array of county part identifiers \(empty for a country\), a 204 No Content response when the upstream answers no parts, a 502 Bad Gateway response when the upstream answers a failure, a 503 Service Unavailable response when it answers nothing at all, or a 400 Bad Request response when the code is blank or the type is missing\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetHistogramSummaryAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetHistogramSummaryAsync\(string, Nullable\<int\>, CancellationToken\) Method

Relays the value distribution histogram of one building\-data column for one county part, so the Column Properties Load splits the buildings of the chosen area into ranges of comparable size \(issue \#30\)\.

The upstream `gis/BuildingData/histogramsummary` takes its criteria in the body (POST) and filters by a single county part at a time, so the page asks per part and merges the answers — the same county-by-county pattern as [GetUniqueValuesAsync\(string, Nullable&lt;int&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetUniqueValuesAsync(string,System.Nullable_int_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.GetUniqueValuesAsync\(string, System\.Nullable\<int\>, System\.Threading\.CancellationToken\)'). Each answer is the `{bucket, rangeStart, rangeEnd, count}` array the page inverts into the equal-count boundaries of the area's buildings. The bucket count is fixed to [HistogramBucketCount](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.HistogramBucketCount 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.HistogramBucketCount') — it is the boundary resolution, and 1000 is the upstream cap — and the buckets are asked for as equal-count ([DiGi\.PostgreSQL\.Table\.Enums\.HistogramBucketing\.EqualCount](https://learn.microsoft.com/en-us/dotnet/api/digi.postgresql.table.enums.histogrambucketing.equalcount 'DiGi\.PostgreSQL\.Table\.Enums\.HistogramBucketing\.EqualCount'), issue #37), so the resolution follows the buildings rather than a value span set by outliers; a host without DiGi-Organization/DiGi.GIS.WebAPI#35 ignores that property and answers equal-width buckets, which the page still inverts. The relay keeps the upstream's 404 as the 204 the page reads as "no values in scope", and answers the rest of what the service did - an answered failure (502) or no answer at all (503) - so the page's outcome can name the cause instead of reading a failure as an empty column (issue #40).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetHistogramSummaryAsync(string columnUniqueId, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetHistogramSummaryAsync(string,System.Nullable_int_,System.Threading.CancellationToken).columnUniqueId'></a>

`columnUniqueId` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique identifier \(slug\) of the column, as listed by [GetColumnsAsync\(CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetColumnsAsync(System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.GetColumnsAsync\(System\.Threading\.CancellationToken\)')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetHistogramSummaryAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional county part identifier scoping the histogram; absent asks for the whole table\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetHistogramSummaryAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the upstream JSON array of bucket rows, a 204 No Content response for the upstream's empty result, a 502 Bad Gateway response when the upstream answers a failure, a 503 Service Unavailable response when it answers nothing at all, or a 400 Bad Request response when the column identifier is blank\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetRepresentativeGLBAsync\(Nullable\<long\>, Nullable\<int\>, Nullable\<double\>, Nullable\<int\>, CancellationToken\) Method

Streams the synthetic archetype of a typology node as a binary glTF \(\.glb\) payload: the footprint of its real representative scaled to the given floor area, with the given storeys \([Building2D\(this Building2D, double, ushort\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Create.Building2D(thisDiGi.GIS.Classes.Building2D,double,ushort) 'DiGi\.GIS\.WebAPI\.UI\.Create\.Building2D\(this DiGi\.GIS\.Classes\.Building2D, double, ushort\)')\), extruded into a building model at elevation 0\.

Stateless: everything the archetype is built from travels in the query, as `POST /typology/representative` answered it. There is no terrain and no surroundings, because the archetype stands nowhere.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetRepresentativeGLBAsync(System.Nullable<long> id, System.Nullable<int> countyId, System.Nullable<double> floorArea, System.Nullable<int> storeys, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).id'></a>

`id` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The database identifier of the real representative\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The county part the real representative is filed under\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).floorArea'></a>

`floorArea` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The archetype's footprint area in square metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).storeys'></a>

`storeys` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The archetype's storeys\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') holding the \.glb file, a 400 Bad Request response for a missing or invalid parameter, or no content when the representative or its model cannot be built\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetUniqueValuesAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## TypologyController\.GetUniqueValuesAsync\(string, Nullable\<int\>, CancellationToken\) Method

Relays the distinct values of one building\-data column, for unique\-value coloring in the Column Properties section\.

The upstream `gis/BuildingData/uniquevalues` answers 404 for an empty result and takes several seconds per county (tens of seconds nationwide). The relay keeps that 404 as the 204 the page reads as "no values in scope", and answers the rest of what the service did - an answered failure (502) or no answer at all (503) - so the page's outcome can name the cause instead of reading a failure as an empty column (issue #40).

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetUniqueValuesAsync(string columnUniqueId, System.Nullable<int> countyId=null, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetUniqueValuesAsync(string,System.Nullable_int_,System.Threading.CancellationToken).columnUniqueId'></a>

`columnUniqueId` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique identifier \(slug\) of the column, as listed by [GetColumnsAsync\(CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetColumnsAsync(System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.GetColumnsAsync\(System\.Threading\.CancellationToken\)')\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetUniqueValuesAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional county part identifier that scopes the distinct values; `null` asks for the whole table\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetUniqueValuesAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the upstream JSON array of primitive values, a 204 No Content response for the upstream's empty result, a 502 Bad Gateway response when the upstream answers a failure, a 503 Service Unavailable response when it answers nothing at all, or a 400 Bad Request response when the column identifier is blank\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.RepresentativeView(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_)'></a>

## TypologyController\.RepresentativeView\(Nullable\<long\>, Nullable\<int\>, Nullable\<double\>, Nullable\<int\>\) Method

Renders the 3D viewer for the synthetic archetype of a typology node, loading its geometry from [GetRepresentativeGLBAsync\(Nullable&lt;long&gt;, Nullable&lt;int&gt;, Nullable&lt;double&gt;, Nullable&lt;int&gt;, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.GetRepresentativeGLBAsync(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.GetRepresentativeGLBAsync\(System\.Nullable\<long\>, System\.Nullable\<int\>, System\.Nullable\<double\>, System\.Nullable\<int\>, System\.Threading\.CancellationToken\)')\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult RepresentativeView(System.Nullable<long> id, System.Nullable<int> countyId, System.Nullable<double> floorArea, System.Nullable<int> storeys);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.RepresentativeView(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_).id'></a>

`id` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int64](https://learn.microsoft.com/en-us/dotnet/api/system.int64 'System\.Int64')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The database identifier of the real representative\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.RepresentativeView(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The county part the real representative is filed under\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.RepresentativeView(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_).floorArea'></a>

`floorArea` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Double](https://learn.microsoft.com/en-us/dotnet/api/system.double 'System\.Double')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The archetype's footprint area in square metres\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.RepresentativeView(System.Nullable_long_,System.Nullable_int_,System.Nullable_double_,System.Nullable_int_).storeys'></a>

`storeys` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The archetype's storeys\.

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') rendering the glTF scene view, or a 400 Bad Request response for a missing or invalid parameter\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.SolveBuildingsAsync(DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter,System.Threading.CancellationToken)'></a>

## TypologyController\.SolveBuildingsAsync\(TypologySolveParameter, CancellationToken\) Method

Solves the Typology definition for the selected administrative area: joins the building data to the definition, runs the solver, and answers the view DTO the area view renders\.

The pipeline: validate the definition against the live column catalog, resolve the area to county part identifiers, count the parts' rows and refuse an area above the ceiling before a page is read, fetch the building data per part (sequential, one retry on a cold partition, stopped at the ceiling), clip to the area when it is below county, solve, and flatten to the view DTO. The page arrives already in the solver's table type - the deployed GIS Web API's own `Create.Table` shape - so the join needs no bridge. The browser never spells a `_type` or a rule name; the join and the solve run server-side.

[DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType](https://learn.microsoft.com/en-us/dotnet/api/digi.gis.postgresql.enums.administrativearealtype 'DiGi\.GIS\.PostgreSQL\.Enums\.AdministrativeArealType') is bound nullable and rejected when absent: the `Undefined` sentinel is -1 and not 0, so a non-nullable binding would silently keep `Country` for an omitted parameter (Coding - WebAPI Contracts, section 2). A country is refused outright as above the ceiling: it is every part there is, not an empty area.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> SolveBuildingsAsync(DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter? typologySolveParameter, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.SolveBuildingsAsync(DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter,System.Threading.CancellationToken).typologySolveParameter'></a>

`typologySolveParameter` [TypologySolveParameter](DiGi.GIS.WebAPI.UI.Classes.md#DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter 'DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologySolveParameter')

The request body: the definition to solve and the area it is solved for\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.SolveBuildingsAsync(DiGi.GIS.WebAPI.UI.Classes.TypologySolveParameter,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the view DTO, a 400 Bad Request response for a rejected definition, a 404 Not Found response when the area has no buildings, a 413 Payload Too Large response when the area exceeds [BuildingSolveCeiling](DiGi.GIS.WebAPI.UI.Constants.md#DiGi.GIS.WebAPI.UI.Constants.Default.BuildingSolveCeiling 'DiGi\.GIS\.WebAPI\.UI\.Constants\.Default\.BuildingSolveCeiling'), or a 503 Service Unavailable response when the column catalog or the building data cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.Start()'></a>

## TypologyController\.Start\(\) Method

Starts the Typology definition page\.

```csharp
public Microsoft.AspNetCore.Mvc.IActionResult Start();
```

#### Returns
[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')  
An [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result that renders the start view\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ValidateDefinitionAsync(System.Text.Json.Nodes.JsonObject,System.Threading.CancellationToken)'></a>

## TypologyController\.ValidateDefinitionAsync\(JsonObject, CancellationToken\) Method

Reads a Typology definition document chosen for Import, validates it against the live column catalog and answers the page state the page replaces its own with\.

The body is bound as a JSON object so that a file that is not JSON is refused before anything is read from it; a body whose `_type` names no known class deserializes to nothing and is refused the same way - never turned into an emptied level. Every check of [TypologyDefinitionErrors\(this VisualColumnTypologyFilter&lt;Column&gt;, IEnumerable&lt;Column&gt;\)](DiGi.GIS.WebAPI.UI.md#DiGi.GIS.WebAPI.UI.Query.TypologyDefinitionErrors(thisDiGi.Typology.Visual.Classes.VisualColumnTypologyFilter_DiGi.Core.IO.Table.Classes.Column_,System.Collections.Generic.IEnumerable_DiGi.PostgreSQL.Table.Classes.Column_) 'DiGi\.GIS\.WebAPI\.UI\.Query\.TypologyDefinitionErrors\(this DiGi\.Typology\.Visual\.Classes\.VisualColumnTypologyFilter\<DiGi\.Core\.IO\.Table\.Classes\.Column\>, System\.Collections\.Generic\.IEnumerable\<DiGi\.PostgreSQL\.Table\.Classes\.Column\>\)') answers 400 with the error list; only a document the page can show in full answers 200, so the page state is replaced after this action succeeds and never before.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> ValidateDefinitionAsync(System.Text.Json.Nodes.JsonObject? jsonObject, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ValidateDefinitionAsync(System.Text.Json.Nodes.JsonObject,System.Threading.CancellationToken).jsonObject'></a>

`jsonObject` [System\.Text\.Json\.Nodes\.JsonObject](https://learn.microsoft.com/en-us/dotnet/api/system.text.json.nodes.jsonobject 'System\.Text\.Json\.Nodes\.JsonObject')

The document, the JSON [ExportDefinitionAsync\(TypologyDefinitionParameter, CancellationToken\)](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ExportDefinitionAsync(DiGi.GIS.WebAPI.UI.Classes.TypologyDefinitionParameter,System.Threading.CancellationToken) 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.TypologyController\.ExportDefinitionAsync\(DiGi\.GIS\.WebAPI\.UI\.Classes\.TypologyDefinitionParameter, System\.Threading\.CancellationToken\)') produced\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.TypologyController.ValidateDefinitionAsync(System.Text.Json.Nodes.JsonObject,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A [System\.Threading\.Tasks\.Task&lt;&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1') containing the page state, a 400 Bad Request response carrying the error list, or a 503 Service Unavailable response when the column catalog cannot be read\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController'></a>

## YearBuiltDataController Class

Provides API endpoints for retrieving and managing year built data\.

```csharp
public class YearBuiltDataController : Microsoft.AspNetCore.Mvc.Controller
```

Inheritance [System\.Object](https://learn.microsoft.com/en-us/dotnet/api/system.object 'System\.Object') → [Microsoft\.AspNetCore\.Mvc\.ControllerBase](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase 'Microsoft\.AspNetCore\.Mvc\.ControllerBase') → [Microsoft\.AspNetCore\.Mvc\.Controller](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controller 'Microsoft\.AspNetCore\.Mvc\.Controller') → YearBuiltDataController
### Constructors

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.YearBuiltDataController(System.Net.Http.IHttpClientFactory)'></a>

## YearBuiltDataController\(IHttpClientFactory\) Constructor

Initializes a new instance of the [YearBuiltDataController](DiGi.GIS.WebAPI.UI.Controllers.md#DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController 'DiGi\.GIS\.WebAPI\.UI\.Controllers\.YearBuiltDataController') class\.

```csharp
public YearBuiltDataController(System.Net.Http.IHttpClientFactory httpClientFactory);
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.YearBuiltDataController(System.Net.Http.IHttpClientFactory).httpClientFactory'></a>

`httpClientFactory` [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory')

The [System\.Net\.Http\.IHttpClientFactory](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.ihttpclientfactory 'System\.Net\.Http\.IHttpClientFactory') used to create HTTP clients\.
### Methods

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken)'></a>

## YearBuiltDataController\.GetItemByReferenceAsync\(string, Nullable\<int\>, CancellationToken\) Method

Retrieves a year built data item based on the specified reference and optional county identifier\.

```csharp
public System.Threading.Tasks.Task<Microsoft.AspNetCore.Mvc.IActionResult> GetItemByReferenceAsync(string reference, System.Nullable<int> countyId, System.Threading.CancellationToken cancellationToken=default(System.Threading.CancellationToken));
```
#### Parameters

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).reference'></a>

`reference` [System\.String](https://learn.microsoft.com/en-us/dotnet/api/system.string 'System\.String')

The unique reference of the item to retrieve\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).countyId'></a>

`countyId` [System\.Nullable&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')[System\.Int32](https://learn.microsoft.com/en-us/dotnet/api/system.int32 'System\.Int32')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.nullable-1 'System\.Nullable\`1')

The optional identifier of the county associated with the item\.

<a name='DiGi.GIS.WebAPI.UI.Controllers.YearBuiltDataController.GetItemByReferenceAsync(string,System.Nullable_int_,System.Threading.CancellationToken).cancellationToken'></a>

`cancellationToken` [System\.Threading\.CancellationToken](https://learn.microsoft.com/en-us/dotnet/api/system.threading.cancellationtoken 'System\.Threading\.CancellationToken')

A cancellation token that can be used by the caller to cancel the asynchronous operation\.

#### Returns
[System\.Threading\.Tasks\.Task&lt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')[Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult')[&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.task-1 'System\.Threading\.Tasks\.Task\`1')  
A task that represents the asynchronous operation, containing an [Microsoft\.AspNetCore\.Mvc\.IActionResult](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.iactionresult 'Microsoft\.AspNetCore\.Mvc\.IActionResult') result\.