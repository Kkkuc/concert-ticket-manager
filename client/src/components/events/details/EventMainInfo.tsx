import type { EventDetails } from "../../../types/event-details.types.ts";
import { EventDate } from "../main-page/EventDate.tsx";
import { EventCategoryBadge } from "./EventCategoryBadge.tsx";
import { EventMainDescription } from "./EventMainDescription.tsx";

export interface EventMainInfoProps {
    event: EventDetails;
}

export function EventMainInfo({ event }: EventMainInfoProps) {
    const containerClass = "bg-white border border-[#ddd] rounded-[3px] p-5";
    const titleClass = "text-2xl font-bold text-[#222]";
    const metaClass = "text-sm text-[#555] mt-2";
    const venueClass = "text-xs text-[#666] mt-1";

    return (
        <div className={containerClass}>
            <EventCategoryBadge category={event.category} />
            <h1 className={titleClass}>{event.title}</h1>

            <p className={metaClass}>
                <EventDate date={event.startAt} /> – <EventDate date={event.endAt} />
            </p>

            <p className={venueClass}>
                {event.venue.city} • {event.venue.name} ({event.venue.address})
            </p>

            <EventMainDescription description={event.description} />
        </div>
    );
}