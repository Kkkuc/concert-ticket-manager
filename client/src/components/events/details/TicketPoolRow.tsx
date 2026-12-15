import {useTranslation} from "react-i18next";
import type {TicketPool} from "../../../types/event-details.types.ts";
import {EventPrice} from "../main-page/EventPrice.tsx";

export interface TicketPoolRowProps {
    pool: TicketPool;
    quantity: number;
    onQuantityChange: (poolId: string, nextQuantity: number) => void;
}

export function TicketPoolRow({pool, quantity, onQuantityChange}: TicketPoolRowProps) {
    const {t} = useTranslation();

    const isSoldOut = pool.availableTickets <= 0;
    const isDisabled = !pool.isOnSale || isSoldOut;

    const rowClass = "py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4";
    const nameClass = "text-sm font-bold text-[#222]";
    const statusClass = "text-xs text-[#666] mt-0.5";
    const rightGroupClass = "flex items-center gap-4 shrink-0";
    const priceClass = "text-sm font-bold text-[#222]";
    const counterClass = "flex items-center border border-[#aaa] rounded-[3px] overflow-hidden";
    const stepButtonClass =
        "px-2.5 py-1 bg-[#eee] text-[#222] text-sm font-bold cursor-pointer hover:bg-[#e2e2e2] disabled:opacity-40 disabled:cursor-not-allowed";
    const countClass = "px-3 py-1 text-sm font-bold text-[#222] bg-white";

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
                        <EventPrice amount={pool.price} currency={pool.currency ?? "PLN"}/>
                    </span>

                <div className={counterClass}>
                    <button
                        type="button"
                        disabled={isDisabled || quantity <= 0}
                        onClick={() => onQuantityChange(pool.ticketPoolId, quantity - 1)}
                        className={stepButtonClass}
                    >
                        −
                    </button>
                    <span className={countClass}>{quantity}</span>
                    <button
                        type="button"
                        disabled={isDisabled || quantity >= pool.availableTickets}
                        onClick={() => onQuantityChange(pool.ticketPoolId, quantity + 1)}
                        className={stepButtonClass}
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}