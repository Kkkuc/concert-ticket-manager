namespace Domain.Models;

public class Coordinator
{
    public Guid UserId { get; set; }
    public string OrganizationName { get; set; } = string.Empty;
    public string Nip { get; set; } = string.Empty;
    public string BankAccountNumber { get; set; } = string.Empty;
    public bool IsVerified { get; set; } = false;
    public DateTime? VerifiedAt { get; set; }
    
    public DateTime? RejectedAt { get; set; }
    
    public string? RejectionReason { get; set; }

    public User User { get; set; } = null!;
    public ICollection<Event> Events { get; set; } = [];
}