using Domain.Enums;

namespace Domain.Models;

public class Order
{
    public Guid OrderId { get; set; }
    public Guid ClientId { get; set; }
    public decimal TotalPrice { get; set; }
    public decimal Fee { get; set; }
    public OrderStatus Status { get; set; } = OrderStatus.PendingPayment;
    public DateTime ExpiresAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? PaidAt { get; set; }

    public User Client { get; set; } = null!;
    public ICollection<OrderItem> OrderItems { get; set; } = [];
    public ICollection<Ticket> Tickets { get; set; } = [];
    public ICollection<TicketLog> TicketLogs { get; set; } = [];
    public ICollection<OrderHistory> OrderHistories { get; set; } = [];
    public ICollection<Payment> Payments { get; set; } = [];
}