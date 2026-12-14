using Domain.Enums;

namespace Domain.Models;

public class User
{
    public Guid UserId { get; set; }
    public string FirstName { get; set; } = string.Empty; 
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string PasswordHash { get; set; } = string.Empty;
    public UserRole Role { get; set; } = UserRole.Client;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public bool IsBlocked { get; set; } = false;
    
    public Coordinator? Coordinator { get; set; }
    public ICollection<UserLog> UserLogs { get; set; } = [];
    public ICollection<EventLog> EventLogs { get; set; } = [];
    public ICollection<Order> Orders { get; set; } = [];
}