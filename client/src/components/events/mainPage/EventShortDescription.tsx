import { useTranslation } from "react-i18next";
import type { EventListItem } from "../../../types/event.types.ts";
import { EventDate } from "./EventDate.tsx";

export interface EventDescriptionProps {
    event: EventListItem;
}

export function EventShortDescription({ event }: EventDescriptionProps) {
    const { t } = useTranslation();

    const bodyClass = "pt-2.5";
    const titleClass = "text-base font-bold text-[#222] group-hover:underline";
    const subtitleClass = "text-sm text-[#555] mt-0.5";
    const metaClass = "flex items-center justify-between text-xs text-[#666] mt-1.5";
    const priceClass = "font-bold text-[#222]";

    return (
        <div className={bodyClass}>
            <h3 className={titleClass}>{event.title}</h3>

            {event.artists.length > 0 && (
                <p className={subtitleClass}>{event.artists.join(", ")}</p>
            )}

            <div className={metaClass}>
                <span>
                    <EventDate date={event.startAt} /> • {event.city} ({event.venueName})
                </span>
                <span className={priceClass}>
                    {event.minPrice !== null
                        ? t("events.priceFrom", { price: event.minPrice.toFixed(2) })
                        : t("events.noPools")}
                </span>
            </div>
        </div>
    );
}