namespace Domain.Models;

public class Artist
{ 
    public Guid ArtistId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Genre { get; set; }
    public string? ImageUrl { get; set; }
    public ICollection<EventArtist> EventArtists { get; set; } = [];
} 