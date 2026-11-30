using System.Security.Claims;
using Application.DTOs;
using Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(
    IAuthService authService,
    IWebHostEnvironment env) : ControllerBase
{
    private const string AuthCookieName = "auth_token";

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
        var token = await authService.LoginAsync(request, cancellationToken);

        if (token is null)
            return Unauthorized(new { error = "auth.errors.invalidCredentials" });

        Response.Cookies.Append(AuthCookieName, token, new CookieOptions
        {
            HttpOnly = true, // Brak dostępu z poziomu document.cookie (ochrona przed XSS)
            Secure = !env.IsDevelopment(), // W devie działa na http://localhost:5000, na produkcji wymusza HTTPS
            SameSite = SameSiteMode.Strict, // Ochrona przed CSRF
            Expires = DateTimeOffset.UtcNow.AddHours(1) // Dopasuj do czasu życia tokenu w JwtTokenService
        });

        return Ok();
    }

    [HttpPost("logout")]
    public IActionResult Logout()
    {
        Response.Cookies.Delete(AuthCookieName, new CookieOptions
        {
            HttpOnly = true,
            Secure = !env.IsDevelopment(),
            SameSite = SameSiteMode.Strict
        });

        return Ok();
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        return Ok(new
        {
            userId = User.FindFirstValue(ClaimTypes.NameIdentifier),
            email = User.FindFirstValue(ClaimTypes.Email),
            firstName = User.FindFirstValue(ClaimTypes.GivenName),
            lastName = User.FindFirstValue(ClaimTypes.Surname),
            role = User.FindFirstValue(ClaimTypes.Role)
        });
    }
}