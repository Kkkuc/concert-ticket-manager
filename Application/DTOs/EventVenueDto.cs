namespace Application.DTOs;

public class EventVenueDto
{
    public Guid EventVenueId { get; init; }
    public string Name { get; init; } = string.Empty;
    public string City { get; init; } = string.Empty;
    public string Address { get; init; } = string.Empty;
    public int Capacity { get; init; }
    public string? Description { get; init; }
    public string? ImageUrl { get; set; }
}