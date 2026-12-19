namespace Application.DTOs;

public class EventFiltersDto
{
    public IReadOnlyList<string> Cities { get; init; } = [];
    public IReadOnlyList<string> Categories { get; init; } = [];
}