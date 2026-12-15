import { useTranslation } from "react-i18next";
import type { TicketPool } from "../../../../types/event-details.types.ts";
import { EventPrice } from "../../main-page/EventPrice.tsx";
import { TicketQuantityCounter } from "./TicketQuantityCounter.tsx";

export interface TicketPoolRowProps {
    pool: TicketPool;
    quantity: number;
    onQuantityChange: (poolId: string, nextQuantity: number) => void;
}

export function TicketPoolRow({ pool, quantity, onQuantityChange }: TicketPoolRowProps) {
    const { t } = useTranslation();

    const isSoldOut = pool.availableTickets <= 0;
    const isDisabled = !pool.isOnSale || isSoldOut;

    const rowClass = "py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4";
    const nameClass = "text-sm font-bold text-[#222]";
    const statusClass = "text-xs text-[#666] mt-0.5";
    const rightGroupClass = "flex items-center gap-4 shrink-0";
    const priceClass = "text-sm font-bold text-[#222]";

    return (
        <div className={rowClass}>
            <div>
                <p className={nameClass}>{pool.poolName}</p>
                <p className={statusClass}>
                    {isSoldOut
                        ? t("events.details.soldOut")
                        : !pool.isOnSale
                            ? t("events.details.salesClosed")
                            : t("events.details.availableCount", {
                                available: pool.availableTickets,
                                max: pool.maxTicketsNumber,
                            })}
                </p>
            </div>

            <div className={rightGroupClass}>
                <span className={priceClass}>
                    <EventPrice amount={pool.price} currency={pool.currency ?? "PLN"} />
                </span>

                <TicketQuantityCounter
                    quantity={quantity}
                    maxAvailable={pool.availableTickets}
                    disabled={isDisabled}
                    onDecrement={() => onQuantityChange(pool.ticketPoolId, quantity - 1)}
                    onIncrement={() => onQuantityChange(pool.ticketPoolId, quantity + 1)}
                />
            </div>
        </div>
    );
}