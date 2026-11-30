using Application.DTOs;

namespace Application.Interfaces;

public interface IUserValidator
{
    Task<Dictionary<string, string>> ValidateRegistrationAsync(
        RegisterRequestDto request,
        CancellationToken cancellationToken = default);
}