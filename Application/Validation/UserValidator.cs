using Application.DTOs;
using Application.Interfaces;
using FluentValidation;
using Microsoft.EntityFrameworkCore;

namespace Application.Validation;

public class UserValidator : AbstractValidator<RegisterRequestDto>
{
    public UserValidator(IApplicationDbContext context)
    {
        RuleFor(x => x.FirstName)
            .NotEmpty().WithMessage("Imię jest wymagane.");

        RuleFor(x => x.LastName)
            .NotEmpty().WithMessage("Nazwisko jest wymagane.");

        RuleFor(x => x.Email)
            .Cascade(CascadeMode.Stop)
            .NotEmpty().WithMessage("Niepoprawny e-mail.")
            .EmailAddress().WithMessage("Niepoprawny e-mail.")
            .MustAsync(async (email, ct) =>
                !await context.Users.AnyAsync(
                    u => u.Email == email.Trim().ToLowerInvariant(), ct))
            .WithMessage("Użytkownik z takim e-mailem już istnieje.");

        RuleFor(x => x.PhoneNumber)
            .Matches(@"^\d{9}$").WithMessage("Telefon musi mieć 9 cyfr.")
            .When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));

        RuleFor(x => x.Password)
            .MinimumLength(8).WithMessage("Hasło musi mieć minimum 8 znaków.");

        RuleFor(x => x.ConfirmPassword)
            .Equal(x => x.Password).WithMessage("Hasła nie są identyczne.");
    }
}