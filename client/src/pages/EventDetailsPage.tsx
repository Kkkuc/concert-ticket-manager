import {useEffect, useState} from "react";
import {useParams} from "react-router";
import {useTranslation} from "react-i18next";
import axios from "axios";
import {getEventDetails} from "../services/eventService.ts";
import type {EventDetails} from "../types/event-details.types.ts";
import {EventThumbnail} from "../components/events/main-page/EventThumbnail.tsx";
import {EventBackButton} from "../components/events/details/EventBackButton.tsx";
import {EventMainInfo} from "../components/events/details/description/first-section/EventMainInfo.tsx";
import {EventDescriptionSection} from "../components/events/details/description/second-section/EventDescriptionSection.tsx";
import {EventArtistsSection} from "../components/events/details/artist/EventArtistSection.tsx";
import {EventVenueCard} from "../components/events/details/venue/EventVenueCard.tsx";
import {EventTicketPoolsSection} from "../components/events/details/ticket/EventTicketPoolsSection.tsx";
import {EventDetailsTitle} from "../components/events/details/EventDetailsTitle.tsx";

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
    const topSectionClass = "grid grid-cols-1 md:grid-cols-2 gap-6 mb-6";
    const bottomSectionClass = "space-y-6";
    const bottomGridClass = "grid grid-cols-1 md:grid-cols-3 gap-6";
    const artistsColClass = "md:col-span-2 h-full";

    if (isLoading) return <p className={infoClass}>{t("events.list.loading")}</p>;
    if (!event) return <p className={infoClass}>{t("events.details.notFound")}</p>;

    return (
        <div>
            <EventBackButton />

            <EventDetailsTitle title={event.title} />

            <div className={topSectionClass}>
                <EventThumbnail imageUrl={event.imageUrl} alt={event.title} />
                <EventMainInfo event={event} />
            </div>

            <div className={bottomSectionClass}>
                <EventDescriptionSection description={event.description} />
                <EventTicketPoolsSection pools={event.ticketPools} />

                <div className={bottomGridClass}>
                    <div className={artistsColClass}>
                        <EventArtistsSection artists={event.artists} />
                    </div>
                    <EventVenueCard venue={event.venue} />
                </div>
            </div>
        </div>
    );
}