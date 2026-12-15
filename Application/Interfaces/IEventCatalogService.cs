using Application.DTOs;

namespace Application.Interfaces;

public interface IEventCatalogService
{
    Task<PagedResultDto<EventListItemDto>> GetEventsAsync(
        EventListRequestDto request,
        CancellationToken cancellationToken = default);

    Task<EventDetailsDto?> GetEventDetailsAsync(
        Guid eventId,
        CancellationToken cancellationToken = default);

    Task<EventFiltersDto> GetFiltersAsync(
        CancellationToken cancellationToken = default);
}