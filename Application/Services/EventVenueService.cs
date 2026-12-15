using Application.DTOs;
using Application.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class EventVenueService(IApplicationDbContext context) : IEventVenueService
{
    public async Task<List<VenueDto>> GetAllAsync()
    {
        var venues = await context.Venues
            .Include(v => v.VenueZones)
            .OrderBy(v => v.Name)
            .ToListAsync();

        return venues.Select(v => new VenueDto
        {
            EventVenueId = v.EventVenueId,
            Name = v.Name,
            City =v.City,
            Address = v.Address,
            Capacity = v.Capacity,
            IsActive = v.IsActive,
            Description = v.Description,
            Zones = v.VenueZones.Select(vz => new VenueZoneDto
            {
                ZoneId = vz.ZoneId,
                ZoneName = vz.ZoneName,
                Capacity = vz.Capacity
            }).ToList()
        }).ToList();
    }
}