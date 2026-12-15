using Application.DTOs;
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

    [HttpPost]
    public async Task<IActionResult> CreateAsync(VenueRequestDto request)
    {
        var venue = await service.CreateAsync(request);
        return StatusCode(StatusCodes.Status201Created, venue);
    }

    [HttpPut("{venueId:guid}")]
    public async Task<IActionResult> UpdateAsync(Guid venueId, VenueRequestDto request)
    {
        var venue = await service.EditAsync(venueId, request);
        if (venue is null)
            return NotFound();
        
        return Ok(venue);
    }
    
    [HttpPatch("{venueId:guid}")]
    public async Task<IActionResult> ChangeIsActiveAsync(Guid venueId)
    {
        var updated = await service.ChangeIsActiveAsync(venueId);
        
        if(!updated)
            return NotFound();
        return Ok(updated);
    }
}