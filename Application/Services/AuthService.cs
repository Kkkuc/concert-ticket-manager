using Application.DTOs;
using Application.Interfaces;
using Application.Validation;
using Domain.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class AuthService(
    IApplicationDbContext context,
    ITokenService tokens,
    IPasswordHasher<User> passwordHasher) : IAuthService
{
    public async Task<Dictionary<string, string>?> RegisterAsync(
        RegisterRequestDto requestDto,
        CancellationToken cancellationToken = default)
    {
        var errors = new UserValidator().Validate(requestDto);
        if (errors.Count > 0)
            return errors;

        var email = requestDto.Email.Trim().ToLowerInvariant();

        if (await context.Users.AnyAsync(u => u.Email == email, cancellationToken))
        {
            return new Dictionary<string, string>
            {
                ["email"] = "Użytkownik z takim e-mailem już istnieje."
            };
        }

        var user = new User
        {
            UserId = Guid.NewGuid(),
            FirstName = requestDto.FirstName.Trim(),
            LastName = requestDto.LastName.Trim(),
            Email = email,
            PhoneNumber = string.IsNullOrWhiteSpace(requestDto.PhoneNumber)
                ? null
                : requestDto.PhoneNumber.Trim(),
            PasswordHash = string.Empty,
            Role = "USER",
            CreatedAt = DateTime.UtcNow
        };

        user.PasswordHash = passwordHasher.HashPassword(user, requestDto.Password);

        context.Users.Add(user);
        await context.SaveChangesAsync(cancellationToken);

        return null;
    }

    public async Task<string?> LoginAsync(
        string email,
        string password,
        CancellationToken cancellationToken = default)
    {
        var normalizedEmail = email.Trim().ToLowerInvariant();

        var user = await context.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Email == normalizedEmail, cancellationToken);

        if (user is null)
            return null;

        var result = passwordHasher.VerifyHashedPassword(
            user, user.PasswordHash, password);

        if (result == PasswordVerificationResult.Failed)
            return null;

        return tokens.CreateToken(user);
    }
}