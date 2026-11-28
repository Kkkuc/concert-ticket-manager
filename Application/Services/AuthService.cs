using Application.DTOs;
using Application.Interfaces;
using Application.Validation;
using Domain.Models;
using Microsoft.AspNetCore.Identity;

namespace Application.Services;

public class AuthService(
    IUserRepository users,
    ITokenService tokens,
    IPasswordHasher<User> passwordHasher)
{
    public async Task<Dictionary<string, string>?> RegisterAsync(
        RegisterRequest request)
    {
        var errors = new UserValidator().Validate(request);

        if (errors.Count > 0)
            return errors;

        var email = request.Email.Trim().ToLowerInvariant();

        if (await users.EmailExistsAsync(email))
        {
            return new Dictionary<string, string>
            {
                ["email"] = "Użytkownik z takim e-mailem już istnieje."
            };
        }

        var user = new User
        {
            UserId = Guid.NewGuid(),
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = email,
            PhoneNumber = string.IsNullOrWhiteSpace(request.PhoneNumber)
                ? null : request.PhoneNumber,
            PasswordHash = string.Empty,
            Role = "USER",
            CreatedAt = DateTime.UtcNow
        };

        user.PasswordHash =
            passwordHasher.HashPassword(user, request.Password);

        await users.AddAsync(user);

        return null;
    }

    public async Task<string?> LoginAsync(string email, string password)
    {
        email = email.Trim().ToLowerInvariant();

        var user = await users.GetByEmailAsync(email);

        if (user == null)
            return null;

        var result = passwordHasher.VerifyHashedPassword(
            user, user.PasswordHash, password);

        if (result == PasswordVerificationResult.Failed)
            return null;

        return tokens.CreateToken(user);
    }
}