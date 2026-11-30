using Application.DTOs;

namespace Application.Interfaces;

public interface IAuthService
{
    Task<Dictionary<string, string>?> RegisterAsync(
        RegisterRequestDto request,
        CancellationToken cancellationToken = default);

    Task<string?> LoginAsync(
        LoginRequestDto request,
        CancellationToken cancellationToken = default);
}