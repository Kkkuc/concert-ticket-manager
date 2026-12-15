using Application.DTOs;

namespace Application.Interfaces;

public interface IEventVenueService
{
    Task<List<VenueDto>> GetAllAsync();
    Task<VenueDto> CreateAsync(VenueRequestDto request);
}