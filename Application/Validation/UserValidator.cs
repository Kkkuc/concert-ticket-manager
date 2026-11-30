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
                !await context.Users.AnyAsync(u => u.Email == email.Trim().ToLowerInvariant(), ct))
            .WithMessage("auth.errors.emailTaken");

        RuleFor(x => x.PhoneNumber)
            .Matches(@"^\d{9}$").WithMessage("auth.errors.invalidPhone")
            .When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));

        RuleFor(x => x.Password)
            .MinimumLength(8).WithMessage("auth.errors.passwordTooShort");

        RuleFor(x => x.ConfirmPassword)
            .Equal(x => x.Password).WithMessage("auth.errors.passwordsDoNotMatch");
        
        When(x => x.IsCoordinator, () =>
        {
            RuleFor(x => x.OrganizationName)
                .NotEmpty().WithMessage("auth.errors.organizationNameRequired")
                .MaximumLength(255).WithMessage("auth.errors.organizationNameTooLong");

            RuleFor(x => x.Nip)
                .Cascade(CascadeMode.Stop)
                .NotEmpty().WithMessage("auth.errors.nipRequired")
                .Matches(@"^\d{10}$").WithMessage("auth.errors.invalidNip")
                .MustAsync(async (nip, ct) =>
                    !await context.Coordinators.AnyAsync(c => c.Nip == nip!.Trim(), ct))
                .WithMessage("auth.errors.nipTaken");

            RuleFor(x => x.BankAccountNumber)
                .NotEmpty().WithMessage("auth.errors.bankAccountRequired")
                .MaximumLength(34).WithMessage("auth.errors.bankAccountTooLong");
        });
        
    }
}