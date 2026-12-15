import { useEffect, useState } from "react";
import { EventCard } from "../components/events/EventCard.tsx";
import { getEventFilters, getEvents } from "../services/eventService.ts";
import type { EventFilters, EventListItem, PagedResult } from "../types/event.types.ts";
import { EventFiltersBar } from "../components/events/main-page/filters/EventFiltersBar.tsx";
import { Pagination } from "../components/events/main-page/Pagination.tsx";

const gridClass = "grid grid-cols-1 md:grid-cols-2 gap-6";
const PAGE_SIZE = 10;

export default function EventsPage() {
    const [pagedEvents, setPagedEvents] = useState<PagedResult<EventListItem>>({
        items: [],
        page: 1,
        pageSize: PAGE_SIZE,
        totalCount: 0,
        totalPages: 0,
    });
    const [filters, setFilters] = useState<EventFilters>({ cities: [], categories: [] });

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState<"asc" | "desc">("asc");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const controller = new AbortController();
        getEventFilters(controller.signal).then(setFilters).catch(() => {});
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        const controller = new AbortController();

        getEvents(
            { search: debouncedSearch, city, category, sort, page, pageSize: PAGE_SIZE },
            controller.signal
        )
            .then(setPagedEvents)
            .catch((err) => {
                if (err.name !== "CanceledError") console.error(err);
            });

        return () => controller.abort();
    }, [debouncedSearch, city, category, sort, page]);

    const handleCityChange = (value: string) => {
        setCity(value);
        setPage(1);
    };

    const handleCategoryChange = (value: string) => {
        setCategory(value);
        setPage(1);
    };

    const handleSortChange = (value: "asc" | "desc") => {
        setSort(value);
        setPage(1);
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const resetFilters = () => {
        setSearch("");
        setDebouncedSearch("");
        setCity("");
        setCategory("");
        setSort("asc");
        setPage(1);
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
                onCityChange={handleCityChange}
                onCategoryChange={handleCategoryChange}
                onSortChange={handleSortChange}
                onReset={resetFilters}
            />

            <div className={gridClass}>
                {pagedEvents.items.map((event) => (
                    <EventCard key={event.eventId} event={event} />
                ))}
            </div>

            <Pagination
                page={pagedEvents.page}
                totalPages={pagedEvents.totalPages}
                totalCount={pagedEvents.totalCount}
                pageSize={pagedEvents.pageSize}
                onPageChange={handlePageChange}
            />
        </div>
    );
}