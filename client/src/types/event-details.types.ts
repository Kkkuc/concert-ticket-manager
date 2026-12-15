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
    imageUrl?: string | null;
}

export interface EventVenue {
    eventVenueId: string;
    name: string;
    city: string;
    address: string;
    capacity: number;
    description?: string | null;
    imageUrl?: string | null;
}

export interface EventArtist {
    artistId: string;
    name: string;
    genre: string;
    performanceOrder: number;
    isHeadliner: boolean;
    imageUrl?: string | null;
}

export interface TicketPool {
    ticketPoolId: string;
    poolName: string;
    price: number;
    currency?: string;
    maxTicketsNumber: number;
    availableTickets: number;
    salesStartAt: string;
    salesEndAt: string;
    isOnSale: boolean;
}