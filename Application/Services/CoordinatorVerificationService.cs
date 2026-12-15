using Application.DTOs;
using Application.Interfaces;
using Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class CoordinatorVerificationService(IApplicationDbContext context) : ICoordinatorVerificationService
{
    public async  Task<List<PendingCoordinatorDto>> GetPendingAsync()
    {
        var pending = await context.Coordinators
            .Where(c => c.IsVerified == false)
            .Where(c => c.IsVerified == false && c.RejectedAt == null)
            .Select(c => new PendingCoordinatorDto
            {
                UserId = c.UserId,
                FirstName = c.User.FirstName,
                LastName = c.User.LastName,
                Email = c.User.Email,
                OrganizationName = c.OrganizationName,
                Nip = c.Nip,
                BankAccountNumber = c.BankAccountNumber,
                CreatedAt = c.User.CreatedAt
            })
            .ToListAsync();
        return pending;
    }

    public async Task<bool> ApproveAsync(Guid id)
    {
        var pendingCoordinator = await context.Coordinators
            .Include(c => c.User)
            .FirstOrDefaultAsync( c=> c.UserId ==id 
                                      && c.IsVerified == false
                                      && c.RejectedAt == null);

        if (pendingCoordinator == null)
        {
            return false;
        }
        
        pendingCoordinator.IsVerified = true;
        pendingCoordinator.VerifiedAt = DateTime.UtcNow;
        pendingCoordinator.User.Role = UserRole.Coordinator;
        
        await context.SaveChangesAsync();
        return true;
    }


    public async Task<bool> RejectAsync(Guid id , string reason)
    {
        var pendingCoordinator = await context.Coordinators
            .FirstOrDefaultAsync(c => c.UserId == id 
                                      && c.IsVerified == false 
                                      && c.RejectedAt == null);
        
        if (pendingCoordinator == null)
        {
            return false;
        }
        
        pendingCoordinator.RejectedAt = DateTime.UtcNow;
        pendingCoordinator.RejectionReason = reason;
        
        await context.SaveChangesAsync();
        return true;
    }
}