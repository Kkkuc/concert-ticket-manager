using Application.DTOs;

namespace Application.Interfaces;

public interface IEventVenueService
{
    Task<List<VenueDto>> GetAllAsync();
    Task<VenueDto> CreateAsync(VenueRequestDto request);
    Task<VenueDto?> EditAsync(Guid venueId, VenueRequestDto request);
    Task<bool> ChangeIsActiveAsync(Guid venueId);
}