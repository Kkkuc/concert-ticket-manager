import {useEffect, useState} from "react";
import {useParams} from "react-router";
import {useTranslation} from "react-i18next";
import axios from "axios";
import {getEventDetails} from "../services/eventService.ts";
import type {EventDetails} from "../types/event-details.types.ts";
import {EventBackButton} from "../components/events/details/EventBackButton.tsx";
import {EventDescriptionSection} from "../components/events/details/description/second-section/EventDescriptionSection.tsx";
import {EventTicketPoolsSection} from "../components/events/details/ticket/EventTicketPoolsSection.tsx";
import {EventDetailsTitle} from "../components/events/details/EventDetailsTitle.tsx";
import {EventMainSection} from "../components/events/details/description/first-section/EventMainSection.tsx";
import {EventArtistSection} from "../components/events/details/EventArtistSection.tsx";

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
    const sectionsClass = "space-y-6";

    if (isLoading) return <p className={infoClass}>{t("events.list.loading")}</p>;
    if (!event) return <p className={infoClass}>{t("events.details.notFound")}</p>;

    return (
        <div>
            <EventBackButton />
            <EventDetailsTitle title={event.title} />

            <EventMainSection event={event} />

            <div className={sectionsClass}>
                <EventDescriptionSection description={event.description} />
                <EventTicketPoolsSection pools={event.ticketPools} />
                <EventArtistSection artists={event.artists} venue={event.venue} />
            </div>
        </div>
    );
}