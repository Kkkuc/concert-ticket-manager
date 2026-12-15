namespace Application.DTOs;

public class VenueRequestDto
{
    public string Name { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public int Capacity { get; set; }
    public string? Description { get; set; }
    public List<VenueZoneRequestDto>? Zones { get; set; } = [];
}
public class VenueZoneRequestDto
{
    public string ZoneName { get; set; } = string.Empty;
    public int  Capacity { get; set; }
}