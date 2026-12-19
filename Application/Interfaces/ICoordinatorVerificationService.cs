using Application.DTOs;

namespace Application.Interfaces;

public interface ICoordinatorVerificationService
{
    Task<List<PendingCoordinatorDto>> GetPendingAsync();
    Task<bool> ApproveAsync(Guid id);
    Task<bool> RejectAsync(Guid id, string reason);
}