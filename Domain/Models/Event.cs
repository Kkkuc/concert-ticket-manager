using Domain.Enums;

namespace Domain.Models;

public class Event
{
    public Guid EventId { get; set; }
    public Guid EventVenueId { get; set; }
    public Guid CoordinatorId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime StartAt { get; set; }
    public DateTime EndAt { get; set; }
    public EventStatus Status { get; set; } = EventStatus.Draft;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public string? ImageUrl { get; set; }

    public EventVenue EventVenue { get; set; } = null!;
    public Coordinator Coordinator { get; set; } = null!;
    public ICollection<EventArtist> EventArtists { get; set; } = [];
    public ICollection<EventLog> EventLogs { get; set; } = [];
    public ICollection<GateToken> GateTokens { get; set; } = [];
    public ICollection<TicketPool> TicketPools { get; set; } = [];
}