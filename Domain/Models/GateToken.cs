namespace Domain.Models;

public class GateToken
{
    public Guid GateTokenId { get; set; }
    public Guid EventId { get; set; }
    public string Token { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime ExpireAt { get; set; }

    public Event Event { get; set; } = null!;
}