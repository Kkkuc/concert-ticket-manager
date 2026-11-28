using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AuthService authService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register()
    {
        var form = await Request.ReadFormAsync();

        var request = new RegisterRequest
        {
            FirstName = form["first_name"].ToString(),
            LastName = form["last_name"].ToString(),
            Email = form["email"].ToString(),
            PhoneNumber = form["phone_number"].ToString(),
            Password = form["password"].ToString(),
            ConfirmPassword = form["confirm_password"].ToString()
        };

        var errors = await authService.RegisterAsync(request);

        if (errors != null)
            return UnprocessableEntity(errors);

        return Ok();
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login()
    {
        var form = await Request.ReadFormAsync();

        var token = await authService.LoginAsync(
            form["email"].ToString(),
            form["password"].ToString());

        if (token == null)
        {
            return Unauthorized(
                new { error = "Nieprawidłowy e-mail lub hasło." });
        }

        return Ok(new { token });
    }
}