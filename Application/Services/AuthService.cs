using Application.DTOs;
using Application.Interfaces;
using Domain.Enums;
using Domain.Models;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class AuthService(
    IApplicationDbContext context,
    ITokenService tokens,
    IPasswordHasher<User> passwordHasher,
    IValidator<RegisterRequestDto> validator) : IAuthService
{
    public async Task<Dictionary<string, string>?> RegisterAsync(
        RegisterRequestDto request,
        CancellationToken cancellationToken = default)
    {
        
        Console.WriteLine($"IsCoordinator: {request.IsCoordinator}");
        Console.WriteLine($"BankAccountNumber length: {request.BankAccountNumber?.Length ?? 0}");
        
        var validationResult = await validator.ValidateAsync(request, cancellationToken);
        if (!validationResult.IsValid)
        {
            return validationResult.Errors
                .GroupBy(e => ToCamelCase(e.PropertyName))
                .ToDictionary(g => g.Key, g => g.First().ErrorMessage);
        }

        var user = CreateUserEntity(request);
        
        if (request.IsCoordinator)
        {
            user.Coordinator = new Coordinator
            {
                UserId = user.UserId,
                OrganizationName = request.OrganizationName!.Trim(),
                Nip = request.Nip!.Trim(),
                BankAccountNumber = request.BankAccountNumber!.Trim(),
                IsVerified = false
            };
        }

        context.Users.Add(user);
        await context.SaveChangesAsync(cancellationToken);

        return null;
    }

    public async Task<string?> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var normalizedEmail = NormalizeEmail(request.Email);

        var user = await context.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Email == normalizedEmail, cancellationToken);

        if (user is null || !IsPasswordValid(user, request.Password))
            return null;

        return tokens.CreateToken(user);
    }

    private static string ToCamelCase(string propertyName) =>
        string.IsNullOrEmpty(propertyName)
            ? propertyName
            : char.ToLowerInvariant(propertyName[0]) + propertyName[1..];

    private static string NormalizeEmail(string email) =>
        email.Trim().ToLowerInvariant();

    private bool IsPasswordValid(User user, string password) =>
        passwordHasher.VerifyHashedPassword(user, user.PasswordHash, password)
        != PasswordVerificationResult.Failed;

    private User CreateUserEntity(RegisterRequestDto request)
    {
        var user = new User
        {
            UserId = Guid.NewGuid(),
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = NormalizeEmail(request.Email),
            PhoneNumber = string.IsNullOrWhiteSpace(request.PhoneNumber)
                ? null
                : request.PhoneNumber.Trim(),
            Role = UserRole.Client,
            CreatedAt = DateTime.UtcNow
        };

        user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
        return user;
    }
}