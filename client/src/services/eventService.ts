import { apiClient } from "../api/apiClient.ts";
import type {
    EventFilters,
    EventListItem,
    EventListRequest,
    PagedResult,
} from "../types/event.types.ts";
import type {EventDetails} from "../types/event-details.types.ts";

export async function getEvents(
    params: EventListRequest = {},
    signal?: AbortSignal
): Promise<PagedResult<EventListItem>> {
    const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, value]) => value !== "" && value !== undefined)
    );

    const { data } = await apiClient.get<PagedResult<EventListItem>>("/events", {
        params: cleanParams,
        signal,
    });
    return data;
}

export async function getEventFilters(signal?: AbortSignal): Promise<EventFilters> {
    const { data } = await apiClient.get<EventFilters>("/events/filters", { signal });
    return data;
}

export async function getEventDetails(
    eventId: string,
    signal?: AbortSignal
): Promise<EventDetails> {
    const { data } = await apiClient.get<EventDetails>(`/events/${eventId}`, { signal });
    return data;
}