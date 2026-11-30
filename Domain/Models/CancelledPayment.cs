namespace Domain.Models;

public class CancelledPayment
{
    public Guid CancelledPaymentId { get; set; }
    public Guid PaymentId { get; set; }
    public string? Reason { get; set; }
    public DateTime CancelledAt { get; set; } = DateTime.UtcNow;

    public Payment Payment { get; set; } = null!;
}