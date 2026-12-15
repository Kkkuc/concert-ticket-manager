namespace Domain.Models;

public class TicketPool
{
    public Guid TicketPoolId { get; set; }
    public Guid EventId { get; set; }
    public string PoolName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string Currency { get; set; } = "PLN";
    public int MaxTicketsNumber { get; set; }
    public DateTime SalesStartAt { get; set; }
    public DateTime SalesEndAt { get; set; }

    public Event Event { get; set; } = null!;
    public ICollection<Ticket> Tickets { get; set; } = [];
    public ICollection<OrderItem> OrderItems { get; set; } = [];
}