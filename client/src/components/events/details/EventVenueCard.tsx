import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { EventVenue } from "../../../types/event-details.types.ts";
import { EventThumbnail } from "../main-page/EventThumbnail.tsx";

export interface EventVenueCardProps {
    venue: EventVenue;
}

export function EventVenueCard({ venue }: EventVenueCardProps) {
    const { t } = useTranslation();

    const sectionClass = "h-full flex flex-col bg-white border border-[#ddd] rounded-[3px] p-5";
    const headingClass = "text-base font-bold text-[#222] mb-3";
    const cardLinkClass =
        "flex-1 group flex flex-col border border-[#eee] rounded-[3px] overflow-hidden transition-colors hover:border-[#bbb]";
    const bodyClass = "p-4";
    const nameClass = "text-sm font-bold text-[#222] group-hover:underline";
    const addressClass = "text-xs text-[#555] mt-1";

    return (
        <section className={sectionClass}>
            <h2 className={headingClass}>{t("events.details.venueLabel")}</h2>

            <Link to={`/venues/${venue.eventVenueId}`} className={cardLinkClass}>
                <EventThumbnail
                    imageUrl={venue.imageUrl}
                    alt={venue.name}
                    fallbackUrl="/stadion-thumbnail-placeholder.jpg"
                />

                <div className={bodyClass}>
                    <p className={nameClass}>{venue.name}</p>
                    <p className={addressClass}>
                        {venue.address}, {venue.city}
                    </p>
                </div>
            </Link>
        </section>
    );
}