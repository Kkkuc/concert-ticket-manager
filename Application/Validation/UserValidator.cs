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
            .NotEmpty().WithMessage("auth.errors.firstNameRequired");

        RuleFor(x => x.LastName)
            .NotEmpty().WithMessage("auth.errors.lastNameRequired");

        RuleFor(x => x.Email)
            .Cascade(CascadeMode.Stop)
            .NotEmpty().WithMessage("auth.errors.invalidEmail")
            .EmailAddress().WithMessage("auth.errors.invalidEmail")
            .MustAsync(async (email, ct) =>
            {
                var normalizedEmail = email.Trim().ToLowerInvariant();
                return !await context.Users.AnyAsync(u => u.Email == normalizedEmail, ct);
            })
            .WithMessage("auth.errors.emailTaken");

        RuleFor(x => x.PhoneNumber)
            .Matches(@"^\d{9}$").WithMessage("auth.errors.invalidPhone")
            .When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));

        RuleFor(x => x.Password)
            .MinimumLength(8).WithMessage("auth.errors.passwordTooShort");

        RuleFor(x => x.ConfirmPassword)
            .Equal(x => x.Password).WithMessage("auth.errors.passwordsDoNotMatch");
    }
}