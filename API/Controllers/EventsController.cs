using Application.DTOs;
using Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/events")]
public class EventsController(IEventCatalogService eventCatalogService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetEvents(
        [FromQuery] EventListRequestDto request,
        CancellationToken cancellationToken)
    {
        var events = await eventCatalogService.GetEventsAsync(request, cancellationToken);
        return Ok(events);
    }

    [HttpGet("filters")]
    public async Task<IActionResult> GetFilters(CancellationToken cancellationToken)
    {
        var filters = await eventCatalogService.GetFiltersAsync(cancellationToken);
        return Ok(filters);
    }

    [HttpGet("{eventId:guid}")]
    public async Task<IActionResult> GetEventDetails(
        Guid eventId,
        CancellationToken cancellationToken)
    {
        var details = await eventCatalogService.GetEventDetailsAsync(eventId, cancellationToken);

        return details is null
            ? NotFound()
            : Ok(details);
    }
}