import { apiClient } from "../api/apiClient.ts";
import type { EventListItem, PagedResult } from "../types/event.types.ts";

export async function getEvents(): Promise<PagedResult<EventListItem>> {
    const { data } = await apiClient.get<PagedResult<EventListItem>>("/events");
    return data;
}