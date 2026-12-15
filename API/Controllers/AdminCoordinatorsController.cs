using Application.DTOs;
using Microsoft.AspNetCore.Mvc;
using Application.Interfaces;
using Domain.Enums;
using Microsoft.AspNetCore.Authorization;

namespace API.Controllers;


[ApiController]
[Route("api/admin/coordinators")]
[Authorize(Roles = nameof(UserRole.Admin) + "," + nameof(UserRole.Operator))]
public class AdminCoordinatorsController(ICoordinatorVerificationService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetPending()
    {
        var pending = await service.GetPendingAsync();
        return Ok(pending);
    }

    [HttpPost("{userId}/approve")]
    public async Task<IActionResult> Approve(Guid userId)
    {
        var successApprove = await service.ApproveAsync(userId);

        if (!successApprove)
        {
            return NotFound();
        }

        return NoContent();
    }

    [HttpPost("{userId}/reject")]
    public async Task<IActionResult> Reject(Guid userId, RejectCoordinatorRequestDto request)
    {
        var successReject = await service.RejectAsync(userId, request.Reason);

        if (!successReject)
        {
            return NotFound();
        }
        
        return NoContent();
    }
}