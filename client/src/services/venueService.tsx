import { apiClient } from "../api/apiClient.ts";

export interface VenueZone {
    zoneId?: string;
    zoneName: string;
    capacity: number;
}

export interface Venue {
    eventVenueId: string;
    name: string;
    city: string;
    address: string;
    capacity: number;
    isActive: boolean;
    description?: string;
    zones: VenueZone[];
}

export type VenueRequest = Omit<Venue, "eventVenueId" | "isActive">;

export const getVenues = () =>
    apiClient.get<Venue[]>("/admin/venues").then((res) => res.data);

export const createVenue = (data: VenueRequest) =>
    apiClient.post<Venue>("/admin/venues", data).then((res) => res.data);

export const updateVenue = (id: string, data: VenueRequest) =>
    apiClient.put<Venue>(`/admin/venues/${id}`, data).then((res) => res.data);

export const toggleVenueActive = (id: string) =>
    apiClient.patch<boolean>(`/admin/venues/${id}`).then((res) => res.data);