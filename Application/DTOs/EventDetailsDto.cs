namespace Application.DTOs;

public class EventDetailsDto
{
    public Guid EventId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Category { get; init; } = string.Empty;
    public string? Description { get; init; }
    public DateTime StartAt { get; init; }
    public DateTime EndAt { get; init; }
    public EventVenueDto Venue { get; init; } = null!;
    public IReadOnlyList<EventArtistDto> Artists { get; init; } = [];
    public IReadOnlyList<TicketPoolDto> TicketPools { get; init; } = [];
    public string? ImageUrl { get; init; }
}