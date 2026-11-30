using System.ComponentModel.DataAnnotations;

namespace Application.DTOs;

public class RegisterRequestDto(
    string firstName,
    string lastName,
    string email,
    string? phoneNumber,
    string password,
    string confirmPassword)
{
    public string FirstName { get; } = firstName;
    public string LastName { get; } = lastName;
    public string Email { get; } = email;
    public string? PhoneNumber { get; } = phoneNumber;
    public string Password { get; } = password;
    public string ConfirmPassword { get; } = confirmPassword;
    
    public bool IsCoordinator { get; set; }
    public string? OrganizationName { get; set; }
    [StringLength(10, MinimumLength = 10)]
    public string? Nip { get; set; }
    public string? BankAccountNumber { get; set; }
}
