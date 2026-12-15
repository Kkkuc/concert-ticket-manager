namespace Domain.Models;

public class EventVenue
{
    public Guid EventVenueId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public int Capacity { get; set; }
    public bool IsActive { get; set; } = true;
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }

    public ICollection<VenueZone> VenueZones { get; set; } = [];
    public ICollection<Event> Events { get; set; } = [];
}