using Application.DTOs;
using Domain.Enums;
using Domain.Models;

namespace Application.Mappings;

public static class EventMappings
{
    public static IQueryable<EventListItemDto> ToListItems(this IQueryable<Event> events, DateTime now)
    {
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
            Currency = e.TicketPools
                .OrderBy(p => p.Price)
                .Select(p => p.Currency)
                .FirstOrDefault(),
            HasAvailableTickets = e.TicketPools.Any(p =>
                p.MaxTicketsNumber > p.OrderItems
                    .Where(i => i.Order.Status == OrderStatus.Paid
                        || (i.Order.Status == OrderStatus.PendingPayment && i.Order.ExpiresAt > now))
                    .Sum(i => i.Quantity)),
            ImageUrl = e.ImageUrl
        });
    }

    public static IQueryable<EventDetailsDto> ToDetails(this IQueryable<Event> events, DateTime now)
    {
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
                Description = e.EventVenue.Description,
                ImageUrl = e.EventVenue.ImageUrl
            },
            Artists = e.EventArtists
                .OrderBy(ea => ea.PerformanceOrder)
                .Select(ea => new EventArtistDto
                {
                    ArtistId = ea.ArtistId,
                    Name = ea.Artist.Name,
                    Genre = ea.Artist.Genre,
                    PerformanceOrder = ea.PerformanceOrder,
                    IsHeadliner = ea.IsHeadliner,
                    ImageUrl = ea.Artist.ImageUrl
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
                    Currency = x.Pool.Currency,
                    MaxTicketsNumber = x.Pool.MaxTicketsNumber,
                    AvailableTickets = x.Available,
                    SalesStartAt = x.Pool.SalesStartAt,
                    SalesEndAt = x.Pool.SalesEndAt,
                    IsOnSale = x.Pool.SalesStartAt <= now && x.Pool.SalesEndAt > now && x.Available > 0
                })
                .ToList(),
            ImageUrl = e.ImageUrl
        });
    }
}