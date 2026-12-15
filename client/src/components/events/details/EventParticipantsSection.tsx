import type { EventArtist, EventVenue } from "../../../types/event-details.types.ts";
import { EventArtistsSection } from "./artist/EventArtistSection.tsx";
import { EventVenueCard } from "./venue/EventVenueCard.tsx";

export interface EventParticipantsSectionProps {
    artists: EventArtist[];
    venue: EventVenue;
}

const gridClass = "grid grid-cols-1 md:grid-cols-3 gap-6";
const artistsColClass = "md:col-span-2 h-full min-w-0";

export function EventParticipantsSection({ artists, venue }: EventParticipantsSectionProps) {
    return (
        <div className={gridClass}>
            <div className={artistsColClass}>
                <EventArtistsSection artists={artists} />
            </div>
            <EventVenueCard venue={venue} />
        </div>
    );
}