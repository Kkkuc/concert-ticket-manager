import { useEffect, useState } from "react";
import { EventCard } from "../components/events/EventCard.tsx";
import { getEvents } from "../services/eventService.ts";
import type { EventListItem } from "../types/event.types.ts";

const gridClass = "grid grid-cols-1 md:grid-cols-2 gap-6";

export default function EventsPage() {
    const [events, setEvents] = useState<EventListItem[]>([]);

    useEffect(() => {
        getEvents().then((data) => setEvents(data.items));
    }, []);

    return (
        <div className={gridClass}>
            {events.map((event) => (
                <EventCard key={event.eventId} event={event} />
            ))}
        </div>
    );
}