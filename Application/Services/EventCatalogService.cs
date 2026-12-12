using Application.DTOs;
using Application.Interfaces;
using Domain.Enums;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class EventCatalogService(IApplicationDbContext context) : IEventCatalogService
{
    public Task<PagedResultDto<EventListItemDto>> GetEventsAsync(
        EventListRequestDto request,
        CancellationToken cancellationToken = default)
    {
        throw new NotImplementedException();
    }

    public Task<EventDetailsDto?> GetEventDetailsAsync(
        Guid eventId,
        CancellationToken cancellationToken = default)
    {
        throw new NotImplementedException();
    }

    public async Task<EventFiltersDto> GetFiltersAsync(
        CancellationToken cancellationToken = default)
    {
        var cities = await UpcomingPublishedEvents()
            .Select(e => e.EventVenue.City)
            .Distinct()
            .OrderBy(city => city)
            .ToListAsync(cancellationToken);

        var categories = await UpcomingPublishedEvents()
            .Select(e => e.Category)
            .Distinct()
            .OrderBy(category => category)
            .ToListAsync(cancellationToken);

        return new EventFiltersDto
        {
            Cities = cities,
            Categories = categories
        };
    }

    private IQueryable<Event> UpcomingPublishedEvents()
    {
        var now = DateTime.UtcNow;

        return context.Events
            .AsNoTracking()
            .Where(e => e.Status == EventStatus.Published && e.StartAt > now);
    }
}