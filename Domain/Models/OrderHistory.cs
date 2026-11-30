using Domain.Enums;

namespace Domain.Models;

public class OrderHistory
{
    public long OrderHistoryId { get; set; }
    public Guid OrderId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public OrderStatus FromStatus { get; set; }
    public OrderStatus ToStatus { get; set; }

    public Order Order { get; set; } = null!;
}