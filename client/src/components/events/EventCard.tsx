import { Link } from "react-router";
import type { EventListItem } from "../../types/event.types.ts";
import { EventThumbnail } from "./main-page/EventThumbnail.tsx";
import { EventShortDescription } from "./main-page/EventShortDescription.tsx";

export interface EventCardProps {
    event: EventListItem;
}

export function EventCard({ event }: EventCardProps) {
    const cardClass = "group block cursor-pointer";

    return (
        <Link to={`/events/${event.eventId}`} className={cardClass}>
            <EventThumbnail imageUrl={event.imageUrl} alt={event.title} />
            <EventShortDescription event={event} />
        </Link>
    );
}