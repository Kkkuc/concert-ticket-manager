using Application.DTOs;
using Application.Interfaces;
using Domain.Enums;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class EventCatalogService(IApplicationDbContext context) : IEventCatalogService
{
    public async Task<PagedResultDto<EventListItemDto>> GetEventsAsync(
        EventListRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var pageSize = Math.Clamp(request.PageSize, 1, EventListRequestDto.MaxPageSize);
        var page = Math.Clamp(request.Page, 1, int.MaxValue / pageSize);

        var events = UpcomingEvents()
            .FilterByCity(request.City)
            .FilterByCategory(request.Category)
            .Search(request.Search);

        var totalCount = await events.CountAsync(cancellationToken);

        var items = await events
            .SortByDate(request.Sort)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListItems()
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
        return await PublishedEvents()
            .Where(e => e.EventId == eventId)
            .ToDetails()
            .SingleOrDefaultAsync(cancellationToken);
    }

    public async Task<EventFiltersDto> GetFiltersAsync(
        CancellationToken cancellationToken = default)
    {
        var cities = UpcomingEvents().Select(e => e.EventVenue.City);
        var categories = UpcomingEvents().Select(e => e.Category);

        return new EventFiltersDto
        {
            Cities = await cities.Distinct().OrderBy(c => c).ToListAsync(cancellationToken),
            Categories = await categories.Distinct().OrderBy(c => c).ToListAsync(cancellationToken)
        };
    }

    private IQueryable<Event> PublishedEvents() =>
        context.Events.AsNoTracking().Where(e => e.Status == EventStatus.Published);

    private IQueryable<Event> UpcomingEvents() =>
        PublishedEvents().Where(e => e.StartAt > DateTime.UtcNow);
}