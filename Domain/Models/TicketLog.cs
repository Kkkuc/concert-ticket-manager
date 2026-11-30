namespace Domain.Models;

public class TicketLog
{
    public long LogId { get; set; }
    public Guid TicketId { get; set; }
    public Guid OrderId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Ticket Ticket { get; set; } = null!;
    public Order Order { get; set; } = null!;
}