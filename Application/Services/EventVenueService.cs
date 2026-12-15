using Application.DTOs;
using Application.Interfaces;
using Domain.Models;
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

    public async Task<VenueDto> CreateAsync(VenueRequestDto request)
    {
        var venue = new EventVenue
        {
            EventVenueId = Guid.NewGuid(),
            Name = request.Name,
            City = request.City,
            Address = request.Address,
            Capacity = request.Capacity,
            Description = request.Description,
            IsActive = true,
            VenueZones = request.Zones.Select(z => new VenueZone
            {
                ZoneId = Guid.NewGuid(),
                ZoneName = z.ZoneName,
                Capacity = z.Capacity
            }).ToList()
        };
        context.Venues.Add(venue);
        await context.SaveChangesAsync();

        return new VenueDto
        {
            EventVenueId = venue.EventVenueId,
            Name = venue.Name,
            City = venue.City,
            Address = venue.Address,
            Capacity = venue.Capacity,
            IsActive = venue.IsActive,
            Description = venue.Description,
            Zones = venue.VenueZones.Select(z => new VenueZoneDto
            {
                ZoneId = z.ZoneId,
                ZoneName = z.ZoneName,
                Capacity = z.Capacity
            }).ToList()
        };
    }
}