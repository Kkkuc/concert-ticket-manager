using Microsoft.AspNetCore.Mvc;
using Application.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace API.Controllers;


[ApiController]
[Route("api/admin/coordinators")]
[Authorize(Roles = "ADMIN")]
public class AdminCoordinatorsController(ICoordinatorVerificationService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetPending()
    {
        var pending = await service.GetPendingAsync();
        return Ok(pending);
    }
}