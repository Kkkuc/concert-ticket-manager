namespace Domain.Models;

public class VenueZone
{
    public Guid ZoneId { get; set; }
    public Guid EventVenueId { get; set; }
    public string ZoneName { get; set; } = string.Empty;
    public int Capacity { get; set; }

    public EventVenue EventVenue { get; set; } = null!;
}