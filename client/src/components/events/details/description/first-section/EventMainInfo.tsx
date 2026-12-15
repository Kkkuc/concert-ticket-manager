import { useTranslation } from "react-i18next";
import type { EventDetails } from "../../../../../types/event-details.types.ts";
import { EventDate } from "../../../main-page/EventDate.tsx";
import { EventCategoryBadge } from "./EventCategoryBadge.tsx";
import { EventDetailRow } from "./EventDetailRow.tsx";

export interface EventMainInfoProps {
    event: EventDetails;
}

export function EventMainInfo({ event }: EventMainInfoProps) {
    const { t } = useTranslation();

    const containerClass =
        "h-full flex flex-col justify-between bg-white border border-[#ddd] rounded-[3px] p-5 divide-y divide-[#eee]";
    const subTextClass = "text-xs text-[#666] mt-0.5";

    return (
        <div className={containerClass}>
            <EventDetailRow label={t("events.details.categoryLabel")}>
                <EventCategoryBadge category={event.category} />
            </EventDetailRow>

            <EventDetailRow label={t("events.details.dateLabel")}>
                <span>
                    <EventDate date={event.startAt} /> – <EventDate date={event.endAt} />
                </span>
            </EventDetailRow>

            <EventDetailRow label={t("events.details.venueLabel")}>
                <span>
                    {event.venue.name} ({event.venue.city})
                </span>
                <p className={subTextClass}>{event.venue.address}</p>
            </EventDetailRow>
        </div>
    );
}