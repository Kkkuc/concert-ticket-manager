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

    public async Task<VenueDto?> EditAsync(Guid venueId, VenueRequestDto request)
    {
        var venue = await context.Venues
            .Include(v => v.VenueZones)
            .FirstOrDefaultAsync(v => v.EventVenueId == venueId);
        if (venue is null)
            return null;
        venue.Name = request.Name;
        venue.City = request.City;
        venue.Address = request.Address;
        venue.Capacity = request.Capacity;
        venue.Description = request.Description;

        context.VenueZones.RemoveRange(venue.VenueZones);
        venue.VenueZones = request.Zones.Select(z => new VenueZone
        {
            ZoneId = Guid.NewGuid(),
            EventVenueId = venue.EventVenueId,
            ZoneName = z.ZoneName,
            Capacity = z.Capacity
        }).ToList();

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
            Zones = venue.VenueZones.Select(vz => new VenueZoneDto
            {
                ZoneId = vz.ZoneId,
                ZoneName = vz.ZoneName,
                Capacity = vz.Capacity
            }).ToList()
        };
    }

    public async Task<bool> ChangeIsActiveAsync(Guid venueId)
    {
        var venue = await context.Venues
            .FirstOrDefaultAsync(v => v.EventVenueId == venueId);

       if (venue is null)
           return false;

       venue.IsActive = !venue.IsActive;
       await context.SaveChangesAsync();
       return true;
    }
}