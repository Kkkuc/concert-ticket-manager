using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Application.Interfaces;

public interface IApplicationDbContext
{
    DbSet<User> Users { get; }
    DbSet<Coordinator> Coordinators { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}