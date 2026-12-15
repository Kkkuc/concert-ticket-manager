using Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/admin/venues")]
[Authorize(Roles = "ADMIN")]
public class AdminVenuesController(IEventVenueService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAllAsync()
    {
        var venues = await service.GetAllAsync();
        return Ok(venues);
    }
}