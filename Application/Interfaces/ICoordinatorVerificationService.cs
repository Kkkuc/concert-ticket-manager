using Application.DTOs;

namespace Application.Interfaces;

public interface ICoordinatorVerificationService
{
    Task<List<PendingCoordinatorDto>> GetPendingAsync();
   
}