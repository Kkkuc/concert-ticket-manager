namespace Application.DTOs;

public class TicketPoolDto
{
    public Guid TicketPoolId { get; init; }
    public string PoolName { get; init; } = string.Empty;
    public decimal Price { get; init; }
    public string Currency { get; init; } = "PLN";
    public int MaxTicketsNumber { get; init; }
    public int AvailableTickets { get; init; }
    public DateTime SalesStartAt { get; init; }
    public DateTime SalesEndAt { get; init; }
    public bool IsOnSale { get; init; }
}