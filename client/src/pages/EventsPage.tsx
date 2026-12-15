import { useEffect, useState } from "react";
import { EventCard } from "../components/events/EventCard.tsx";
import {getEventFilters, getEvents} from "../services/eventService.ts";
import type {EventFilters, EventListItem} from "../types/event.types.ts";
import {EventFiltersBar} from "../components/events/main-page/filters/EventFiltersBar.tsx";

const gridClass = "grid grid-cols-1 md:grid-cols-2 gap-6";

export default function EventsPage() {
    const [events, setEvents] = useState<EventListItem[]>([]);
    const [filters, setFilters] = useState<EventFilters>({ cities: [], categories: [] });

    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState<"asc" | "desc">("asc");

    useEffect(() => {
        getEventFilters().then(setFilters);
    }, []);

    useEffect(() => {
        getEvents({ search, city, category, sort }).then((data) => setEvents(data.items));
    }, [search, city, category, sort]);

    const resetFilters = () => {
        setSearch("");
        setCity("");
        setCategory("");
        setSort("asc");
    };

    return (
        <div>
            <EventFiltersBar
                filters={filters}
                search={search}
                city={city}
                category={category}
                sort={sort}
                onSearchChange={setSearch}
                onCityChange={setCity}
                onCategoryChange={setCategory}
                onSortChange={setSort}
                onReset={resetFilters}
            />

            <div className={gridClass}>
                {events.map((event) => (
                    <EventCard key={event.eventId} event={event} />
                ))}
            </div>
        </div>
    );
}