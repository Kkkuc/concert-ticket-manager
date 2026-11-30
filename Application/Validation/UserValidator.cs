using System.Globalization;
using Application.DTOs;
using Application.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Application.Validation;

public class UserValidator(IApplicationDbContext context) : IUserValidator
{
    public async Task<Dictionary<string, string>> ValidateRegistrationAsync(
        RegisterRequestDto request,
        CancellationToken cancellationToken = default)
    {
        var errors = new Dictionary<string, string>();

        ValidateFields(request, errors);

        if (errors.Count > 0)
            return errors;

        var normalizedEmail = request.Email.Trim().ToLowerInvariant();

        var emailExists = await context.Users
            .AnyAsync(u => u.Email == normalizedEmail, cancellationToken);

        if (emailExists)
            errors["email"] = "Użytkownik z takim e-mailem już istnieje.";

        return errors;
    }

    private static void ValidateFields(
        RegisterRequestDto request,
        Dictionary<string, string> errors)
    {
        if (string.IsNullOrWhiteSpace(request.FirstName))
            errors["firstName"] = "Imię jest wymagane.";

        if (string.IsNullOrWhiteSpace(request.LastName))
            errors["lastName"] = "Nazwisko jest wymagane.";

        if (string.IsNullOrWhiteSpace(request.Email) || !request.Email.Contains('@'))
            errors["email"] = "Niepoprawny e-mail.";

        if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
        {
            var trimmedPhone = request.PhoneNumber.Trim();
            var isNineDigits = trimmedPhone.Length == 9 &&
                               long.TryParse(
                                   trimmedPhone,
                                   NumberStyles.None,
                                   CultureInfo.InvariantCulture,
                                   out _);

            if (!isNineDigits)
                errors["phoneNumber"] = "Telefon musi mieć 9 cyfr.";
        }

        if (string.IsNullOrEmpty(request.Password) || request.Password.Length < 8)
            errors["password"] = "Hasło musi mieć minimum 8 znaków.";

        if (request.Password != request.ConfirmPassword)
            errors["confirmPassword"] = "Hasła nie są identyczne.";
    }
}