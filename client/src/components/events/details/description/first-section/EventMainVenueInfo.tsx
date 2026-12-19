import { Link } from "react-router";
import type { EventVenue } from "../../../../../types/event-details.types.ts";

export interface EventMainVenueInfoProps {
    venue: EventVenue;
}

const linkClass = "hover:underline";
const addressClass = "text-xs text-[#666] mt-0.5";

export function EventMainVenueInfo({ venue }: EventMainVenueInfoProps) {
    return (
        <>
            <Link to={`/venues/${venue.eventVenueId}`} className={linkClass}>
                {venue.name} ({venue.city})
            </Link>
            <p className={addressClass}>{venue.address}</p>
        </>
    );
}