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
}
