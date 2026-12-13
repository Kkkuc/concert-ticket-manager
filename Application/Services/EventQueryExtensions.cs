using Application.DTOs;
using Domain.Enums;
using Domain.Models;

namespace Application.Services;

public static class EventQueryExtensions
{
    public static IQueryable<Event> FilterByCity(this IQueryable<Event> events, string? city)
    {
        if (string.IsNullOrWhiteSpace(city)) return events;

        var value = city.Trim().ToLowerInvariant();
        return events.Where(e => e.EventVenue.City.ToLower() == value);
    }

    public static IQueryable<Event> FilterByCategory(this IQueryable<Event> events, string? category)
    {
        if (string.IsNullOrWhiteSpace(category)) return events;

        var value = category.Trim().ToLowerInvariant();
        return events.Where(e => e.Category.ToLower() == value);
    }

    public static IQueryable<Event> Search(this IQueryable<Event> events, string? search)
    {
        if (string.IsNullOrWhiteSpace(search)) return events;

        var value = search.Trim().ToLowerInvariant();
        return events.Where(e =>
            e.Title.ToLower().Contains(value)
            || e.EventArtists.Any(ea => ea.Artist.Name.ToLower().Contains(value)));
    }

    public static IQueryable<Event> SortByDate(this IQueryable<Event> events, string? sort)
    {
        return string.Equals(sort, "desc", StringComparison.OrdinalIgnoreCase)
            ? events.OrderByDescending(e => e.StartAt).ThenBy(e => e.EventId)
            : events.OrderBy(e => e.StartAt).ThenBy(e => e.EventId);
    }

    public static IQueryable<EventListItemDto> ToListItems(this IQueryable<Event> events)
    {
        var now = DateTime.UtcNow;

        return events.Select(e => new EventListItemDto
        {
            EventId = e.EventId,
            Title = e.Title,
            Category = e.Category,
            StartAt = e.StartAt,
            VenueName = e.EventVenue.Name,
            City = e.EventVenue.City,
            Artists = e.EventArtists
                .OrderByDescending(ea => ea.IsHeadliner)
                .ThenBy(ea => ea.PerformanceOrder)
                .Select(ea => ea.Artist.Name)
                .ToList(),
            MinPrice = e.TicketPools.Min(p => (decimal?)p.Price),
            HasAvailableTickets = e.TicketPools.Any(p =>
                p.MaxTicketsNumber > p.OrderItems
                    .Where(i => i.Order.Status == OrderStatus.Paid
                        || (i.Order.Status == OrderStatus.PendingPayment && i.Order.ExpiresAt > now))
                    .Sum(i => i.Quantity))
        });
    }

    public static IQueryable<EventDetailsDto> ToDetails(this IQueryable<Event> events)
    {
        var now = DateTime.UtcNow;

        return events.Select(e => new EventDetailsDto
        {
            EventId = e.EventId,
            Title = e.Title,
            Category = e.Category,
            Description = e.Description,
            StartAt = e.StartAt,
            EndAt = e.EndAt,
            Venue = new EventVenueDto
            {
                EventVenueId = e.EventVenue.EventVenueId,
                Name = e.EventVenue.Name,
                City = e.EventVenue.City,
                Address = e.EventVenue.Address,
                Capacity = e.EventVenue.Capacity,
                Description = e.EventVenue.Description
            },
            Artists = e.EventArtists
                .OrderBy(ea => ea.PerformanceOrder)
                .Select(ea => new EventArtistDto
                {
                    ArtistId = ea.ArtistId,
                    Name = ea.Artist.Name,
                    Genre = ea.Artist.Genre,
                    PerformanceOrder = ea.PerformanceOrder,
                    IsHeadliner = ea.IsHeadliner
                })
                .ToList(),
            TicketPools = e.TicketPools
                .OrderBy(p => p.Price)
                .Select(p => new
                {
                    Pool = p,
                    Available = p.MaxTicketsNumber - p.OrderItems
                        .Where(i => i.Order.Status == OrderStatus.Paid
                            || (i.Order.Status == OrderStatus.PendingPayment && i.Order.ExpiresAt > now))
                        .Sum(i => i.Quantity)
                })
                .Select(x => new TicketPoolDto
                {
                    TicketPoolId = x.Pool.TicketPoolId,
                    PoolName = x.Pool.PoolName,
                    Price = x.Pool.Price,
                    MaxTicketsNumber = x.Pool.MaxTicketsNumber,
                    AvailableTickets = x.Available,
                    SalesStartAt = x.Pool.SalesStartAt,
                    SalesEndAt = x.Pool.SalesEndAt,
                    IsOnSale = x.Pool.SalesStartAt <= now && x.Pool.SalesEndAt > now && x.Available > 0
                })
                .ToList()
        });
    }
}