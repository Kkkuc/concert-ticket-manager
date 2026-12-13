namespace Application.DTOs;

public class EventListRequestDto
{
    public const int MaxPageSize = 50;

    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 10;
    public string? City { get; init; }
    public string? Category { get; init; }
    public string? Search { get; init; }
    public string? Sort { get; init; } = "asc";
}