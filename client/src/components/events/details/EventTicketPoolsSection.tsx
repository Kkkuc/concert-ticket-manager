import type {TicketPool} from "../../../types/event-details.types.ts";

export interface EventTicketPoolsSectionProps {
    pools: TicketPool[];
}

export function EventTicketPoolsSection({ pools }: EventTicketPoolsSectionProps) {
    return (
        <>{pools[0].ticketPoolId}</>
    );
}