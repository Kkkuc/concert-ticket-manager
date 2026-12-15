using Application.DTOs;
using Application.Extensions;
using Application.Interfaces;
using Application.Mappings;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class EventCatalogService(IApplicationDbContext context) : IEventCatalogService
{
    public async Task<PagedResultDto<EventListItemDto>> GetEventsAsync(
        EventListRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        var pageSize = Math.Clamp(request.PageSize, 1, EventListRequestDto.MaxPageSize);
        var page = Math.Clamp(request.Page, 1, int.MaxValue / pageSize);

        var query = context.Events
            .AsNoTracking()
            .OnlyUpcoming(now)
            .FilterByCity(request.City)
            .FilterByCategory(request.Category)
            .Search(request.Search);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .SortByDate(request.Sort)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListItems(now)
            .ToListAsync(cancellationToken);

        return new PagedResultDto<EventListItemDto>
        {
            Items = items,
            Page = page,
            PageSize = pageSize,
            TotalCount = totalCount
        };
    }

    public async Task<EventDetailsDto?> GetEventDetailsAsync(
        Guid eventId,
        CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;

        return await context.Events
            .AsNoTracking()
            .OnlyPublished()
            .Where(e => e.EventId == eventId)
            .ToDetails(now)
            .SingleOrDefaultAsync(cancellationToken);
    }

    public async Task<EventFiltersDto> GetFiltersAsync(
        CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        var upcoming = context.Events.AsNoTracking().OnlyUpcoming(now);

        return new EventFiltersDto
        {
            Cities = await upcoming.Select(e => e.EventVenue.City).Distinct().OrderBy(c => c).ToListAsync(cancellationToken),
            Categories = await upcoming.Select(e => e.Category).Distinct().OrderBy(c => c).ToListAsync(cancellationToken)
        };
    }
}