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

export interface EventDetails {
    eventId: string;
    title: string;
    category: string;
    description?: string | null;
    startAt: string;
    endAt: string;
    venue: EventVenue;
    artists: EventArtist[];
    ticketPools: TicketPool[];
}

export interface EventVenue {
    eventVenueId: string;
    name: string;
    city: string;
    address: string;
    capacity: number;
    description?: string | null;
}

export interface EventArtist {
    artistId: string;
    name: string;
    genre: string;
    performanceOrder: number;
    isHeadliner: boolean;
}

export interface TicketPool {
    ticketPoolId: string;
    poolName: string;
    price: number;
    maxTicketsNumber: number;
    availableTickets: number;
    salesStartAt: string;
    salesEndAt: string;
    isOnSale: boolean;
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
}

export interface EventListRequest {
    city?: string;
    category?: string;
    search?: string;
    sort?: 'asc' | 'desc';
    page?: number;
    pageSize?: number;
}