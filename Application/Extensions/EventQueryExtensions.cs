using Domain.Enums;
using Domain.Models;

namespace Application.Extensions;

public static class EventQueryExtensions
{
    extension(IQueryable<Event> events)
    {
        public IQueryable<Event> OnlyPublished()
            => events.Where(e => e.Status == EventStatus.Published);

        public IQueryable<Event> OnlyUpcoming(DateTime now)
            => events.OnlyPublished().Where(e => e.StartAt > now);

        public IQueryable<Event> FilterByCity(string? city)
        {
            if (string.IsNullOrWhiteSpace(city)) return events;

            var value = city.Trim().ToLowerInvariant();
            return events.Where(e => e.EventVenue.City.ToLower() == value);
        }

        public IQueryable<Event> FilterByCategory(string? category)
        {
            if (string.IsNullOrWhiteSpace(category)) return events;

            var value = category.Trim().ToLowerInvariant();
            return events.Where(e => e.Category.ToLower() == value);
        }

        public IQueryable<Event> Search(string? search)
        {
            if (string.IsNullOrWhiteSpace(search)) return events;

            var value = search.Trim().ToLowerInvariant();
            return events.Where(e =>
                e.Title.Contains(value, StringComparison.CurrentCultureIgnoreCase)
                || e.EventArtists.Any(ea => ea.Artist.Name.Contains(value, StringComparison.CurrentCultureIgnoreCase)));
        }

        public IQueryable<Event> SortByDate(string? sort)
        {
            return string.Equals(sort, "desc", StringComparison.OrdinalIgnoreCase)
                ? events.OrderByDescending(e => e.StartAt).ThenBy(e => e.EventId)
                : events.OrderBy(e => e.StartAt).ThenBy(e => e.EventId);
        }
    }
}