import type { EventDetails } from "../../../types/event-details.types.ts";
import { EventThumbnail } from "../main-page/EventThumbnail.tsx";
import { EventMainInfo } from "./description/first-section/EventMainInfo.tsx";

export interface EventHeroSectionProps {
    event: EventDetails;
}

const gridClass = "grid grid-cols-1 md:grid-cols-2 gap-6 mb-6";

export function EventHeroSection({ event }: EventHeroSectionProps) {
    return (
        <div className={gridClass}>
            <EventThumbnail imageUrl={event.imageUrl} alt={event.title} />
            <EventMainInfo event={event} />
        </div>
    );
}