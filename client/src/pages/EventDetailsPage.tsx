import {useEffect, useState} from "react";
import {useParams} from "react-router";
import {useTranslation} from "react-i18next";
import axios from "axios";
import {getEventDetails} from "../services/eventService.ts";
import type {EventDetails} from "../types/event-details.types.ts";
import {EventThumbnail} from "../components/events/main-page/EventThumbnail.tsx";
import {EventBackButton} from "../components/events/details/EventBackButton.tsx";
import {EventMainInfo} from "../components/events/details/EventMainInfo.tsx";
import {EventDescriptionSection} from "../components/events/details/EventDescriptionSection.tsx";

interface FetchState {
    loadedForId: string | undefined;
    data: EventDetails | null;
}

export default function EventDetailsPage() {
    const {eventId} = useParams<{ eventId: string }>();
    const {t} = useTranslation();

    const [fetchState, setFetchState] = useState<FetchState>({
        loadedForId: undefined,
        data: null,
    });

    useEffect(() => {
        if (!eventId) return;

        const controller = new AbortController();

        getEventDetails(eventId, controller.signal)
            .then((data) => {
                setFetchState({loadedForId: eventId, data});
            })
            .catch((err) => {
                if (!axios.isCancel(err)) {
                    setFetchState({loadedForId: eventId, data: null});
                }
            });

        return () => controller.abort();
    }, [eventId]);

    const isLoading = Boolean(eventId) && fetchState.loadedForId !== eventId;
    const event = fetchState.loadedForId === eventId ? fetchState.data : null;

    const infoClass = "text-sm text-[#555]";
    const titleClass = "text-2xl sm:text-3xl font-bold text-[#222] text-center mb-6";
    const topSectionClass = "grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-6";
    const bottomSectionClass = "space-y-6";

    if (isLoading) return <p className={infoClass}>{t("events.list.loading")}</p>;
    if (!event) return <p className={infoClass}>{t("events.details.notFound")}</p>;

    return (
        <div>
            <EventBackButton />

            <h1 className={titleClass}>{event.title}</h1>

            <div className={topSectionClass}>
                <EventThumbnail imageUrl={event.imageUrl} alt={event.title} />
                <EventMainInfo event={event} />
            </div>

            <div className={bottomSectionClass}>
                <EventDescriptionSection description={event.description} />
                placeholder
            </div>
        </div>
    );
}