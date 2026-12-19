using System.ComponentModel.DataAnnotations;

namespace Application.DTOs;

public class RejectCoordinatorRequestDto
{
    [Required, MaxLength(255)]
    public string Reason { get; set; } = string.Empty;
    
}