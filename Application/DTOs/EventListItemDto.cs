namespace Application.DTOs;

public class EventListItemDto
{
    public Guid EventId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Category { get; init; } = string.Empty;
    public DateTime StartAt { get; init; }
    public string VenueName { get; init; } = string.Empty;
    public string City { get; init; } = string.Empty;
    public IReadOnlyList<string> Artists { get; init; } = [];
    public decimal? MinPrice { get; init; }
    public string? Currency { get; init; } = "PLN";
    public bool HasAvailableTickets { get; init; }
    public string? ImageUrl { get; init; }
}