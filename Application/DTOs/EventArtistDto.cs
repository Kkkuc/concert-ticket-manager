namespace Application.DTOs;

public class EventArtistDto
{
    public Guid ArtistId { get; init; }
    public string Name { get; init; } = string.Empty;
    public string? Genre { get; init; }
    public int PerformanceOrder { get; init; }
    public bool IsHeadliner { get; init; }
    public string? ImageUrl { get; set; }
}