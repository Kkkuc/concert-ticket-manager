export interface EventListItem {
    eventId: string;
    title: string;
    category: string;
    startAt: string;
    venueName: string;
    city: string;
    artists: string[];
    minPrice: number | null;
    currency: string;
    hasAvailableTickets: boolean;
    imageUrl?: string | null;
}

export interface EventFilters {
    cities: string[];
    categories: string[];
}

export interface PagedResult<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}

export interface EventListRequest {
    city?: string;
    category?: string;
    search?: string;
    sort?: 'asc' | 'desc';
    page?: number;
    pageSize?: number;
}