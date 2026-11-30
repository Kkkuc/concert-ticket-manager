using Domain.Enums;

namespace Domain.Models;

public class Ticket
{
    public Guid TicketId { get; set; }
    public Guid OrderId { get; set; }
    public Guid TicketPoolId { get; set; }
    public Guid Token { get; set; }
    public DateTime? ScannedAt { get; set; }
    public TicketStatus Status { get; set; } = TicketStatus.Active;

    public Order Order { get; set; } = null!;
    public TicketPool TicketPool { get; set; } = null!;
    public ICollection<TicketLog> TicketLogs { get; set; } = [];
}