namespace Application.DTOs;

public class VenueZoneDto
{
    public Guid ZoneId { get; set; }
    public string ZoneName { get; set; } = string.Empty;
    public int Capacity { get; set; }
}