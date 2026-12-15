using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Application.Interfaces;

public interface IApplicationDbContext
{
    DbSet<User> Users { get; }
    DbSet<Coordinator> Coordinators { get; }
    DbSet<EventVenue> Venues { get; }
    DbSet<VenueZone> VenueZones { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}