import { useTranslation } from "react-i18next";
import type { EventArtist } from "../../../../types/event-details.types.ts";
import { EventArtistCard } from "./EventArtistCard.tsx";

export interface EventArtistsSectionProps {
    artists: EventArtist[];
}

export function EventArtistsSection({ artists }: EventArtistsSectionProps) {
    const { t } = useTranslation();

    if (artists.length === 0) return null;

    const sectionClass = "h-full bg-white border border-[#ddd] rounded-[3px] p-5";
    const headingClass = "text-base font-bold text-[#222] mb-4";
    const rowClass = "flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2";

    return (
        <section className={sectionClass}>
            <h2 className={headingClass}>{t("events.details.artists")}</h2>
            <div className={rowClass}>
                {artists.map((artist) => (
                    <EventArtistCard key={artist.artistId} artist={artist} />
                ))}
            </div>
        </section>
    );
}