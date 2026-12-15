import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { EventListItem } from "../../types/event.types.ts";

export interface EventCardProps {
    event: EventListItem;
}

export function EventCard({ event }: EventCardProps) {
    const { t, i18n } = useTranslation();

    const formattedDate = new Intl.DateTimeFormat(i18n.language || "pl-PL", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(event.startAt));

    const cardClass = "group block cursor-pointer";
    const thumbnailClass =
        "w-full aspect-video bg-[#222] border border-[#ddd] rounded-[3px] flex items-center justify-center text-white/20 text-3xl font-bold uppercase tracking-widest group-hover:border-[#333] transition-colors";
    const bodyClass = "pt-2.5";
    const titleClass = "text-base font-bold text-[#222] group-hover:underline";
    const subtitleClass = "text-sm text-[#555] mt-0.5";
    const metaClass = "flex items-center justify-between text-xs text-[#666] mt-1.5";
    const priceClass = "font-bold text-[#222]";

    return (
        <Link to={`/events/${event.eventId}`} className={cardClass}>
            <div className={thumbnailClass}>
                {event.category}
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