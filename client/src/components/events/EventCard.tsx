import { useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { EventListItem } from "../../types/event.types.ts";

export interface EventCardProps {
    event: EventListItem;
}

const PLACEHOLDER_IMAGE = "../public/event-thumbmail-placeholder.jpg";

export function EventCard({ event }: EventCardProps) {
    const { t, i18n } = useTranslation();
    const [imgError, setImgError] = useState(false);

    const formattedDate = new Intl.DateTimeFormat(i18n.language || "pl-PL", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(event.startAt));

    const imageSrc = !imgError && event.imageUrl
        ? event.imageUrl
        : PLACEHOLDER_IMAGE;

    const cardClass = "group block cursor-pointer";
    const thumbnailWrapperClass =
        "w-full aspect-video bg-[#222] border border-[#ddd] rounded-[3px] overflow-hidden group-hover:border-[#333] transition-colors";
    const imageClass =
        "w-full h-full object-cover transition-transform duration-200 group-hover:scale-105";
    const bodyClass = "pt-2.5";
    const titleClass = "text-base font-bold text-[#222] group-hover:underline";
    const subtitleClass = "text-sm text-[#555] mt-0.5";
    const metaClass = "flex items-center justify-between text-xs text-[#666] mt-1.5";
    const priceClass = "font-bold text-[#222]";

    return (
        <Link to={`/events/${event.eventId}`} className={cardClass}>
            <div className={thumbnailWrapperClass}>
                <img
                    src={imageSrc}
                    alt={event.title}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className={imageClass}
                />
            </div>

            <div className={bodyClass}>
                <h3 className={titleClass}>{event.title}</h3>

                {event.artists.length > 0 && (
                    <p className={subtitleClass}>{event.artists.join(", ")}</p>
                )}

                <div className={metaClass}>
                    <span>{formattedDate} • {event.city} ({event.venueName})</span>
                    <span className={priceClass}>
                        {event.minPrice !== null
                            ? t("events.priceFrom", { price: event.minPrice.toFixed(2) })
                            : t("events.noPools")}
                    </span>
                </div>
            </div>
        </Link>
    );
}