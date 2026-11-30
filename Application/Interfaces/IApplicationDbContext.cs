using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Application.Interfaces;

public interface IApplicationDbContext
{
    DbSet<User> Users { get; }
    DbSet<Artist> Artists { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}