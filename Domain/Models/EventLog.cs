namespace Domain.Models;

public class EventLog
{
    public long LogId { get; set; }
    public Guid EventId { get; set; }
    public Guid UserId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Event Event { get; set; } = null!;
    public User User { get; set; } = null!;
}