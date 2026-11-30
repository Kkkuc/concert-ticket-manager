using Application.DTOs;

namespace Application.Interfaces;

public interface IAuthService
{
    Task<Dictionary<string, string>?> RegisterAsync(
        RegisterRequestDto requestDto,
        CancellationToken cancellationToken = default);

    Task<string?> LoginAsync(
        string email,
        string password,
        CancellationToken cancellationToken = default);
}