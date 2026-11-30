using Application.DTOs;
using Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(
        RegisterRequestDto request,
        CancellationToken cancellationToken)
    {
        var errors = await authService.RegisterAsync(request, cancellationToken);

        return errors is not null
            ? UnprocessableEntity(errors)
            : Ok();
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(
        LoginRequestDto request,
        CancellationToken cancellationToken)
    {
        var token = await authService.LoginAsync(
            request.Email,
            request.Password,
            cancellationToken);

        return token is null
            ? Unauthorized(new { error = "Nieprawidłowy e-mail lub hasło." })
            : Ok(new { token });
    }
}