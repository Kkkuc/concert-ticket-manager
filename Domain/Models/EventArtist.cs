namespace Domain.Models;

public class EventArtist
{
    public Guid EventId { get; set; }
    public Guid ArtistId { get; set; }
    public int PerformanceOrder { get; set; }
    public bool IsHeadliner { get; set; }

    public Event Event { get; set; } = null!;
    public Artist Artist { get; set; } = null!;
}