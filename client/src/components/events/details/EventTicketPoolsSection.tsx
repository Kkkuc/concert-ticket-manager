import {useState} from "react";
import {useTranslation} from "react-i18next";
import type {TicketPool} from "../../../types/event-details.types.ts";
import {TicketPoolRow} from "./TicketPoolRow.tsx";
import {EventPrice} from "../main-page/EventPrice.tsx";

export interface EventTicketPoolsSectionProps {
    pools: TicketPool[];
}

export function EventTicketPoolsSection({pools}: EventTicketPoolsSectionProps) {
    const {t} = useTranslation();
    const [selected, setSelected] = useState<Record<string, number>>({});

    const handleQuantityChange = (poolId: string, nextQuantity: number) => {
        setSelected((prev) => ({
            ...prev,
            [poolId]: Math.max(0, nextQuantity),
        }));
    };

    const totalTickets = Object.values(selected).reduce((sum, qty) => sum + qty, 0);
    const totalPrice = pools.reduce(
        (sum, pool) => sum + pool.price * (selected[pool.ticketPoolId] ?? 0),
        0
    );
    const currency = pools[0]?.currency ?? "PLN";

    const sectionClass = "bg-white border border-[#ddd] rounded-[3px] p-5";
    const headingClass = "text-base font-bold text-[#222] mb-3";
    const emptyClass = "text-sm text-[#555]";
    const listClass = "divide-y divide-[#eee]";
    const footerClass =
        "mt-4 pt-4 border-t border-[#ddd] flex items-center justify-between gap-4";
    const summaryClass = "text-sm text-[#555]";
    const totalPriceClass = "text-base font-bold text-[#222] ml-1.5";
    const buyButtonClass =
        "px-5 py-2.5 bg-[#222] text-white rounded-[3px] text-sm font-bold cursor-pointer transition-colors hover:bg-[#333] disabled:opacity-40 disabled:cursor-not-allowed";

    return (
        <section className={sectionClass}>
            <h2 className={headingClass}>{t("events.details.tickets")}</h2>

            {pools.length === 0 ? (
                <p className={emptyClass}>{t("events.price.noPools")}</p>
            ) : (
                <>
                    <div className={listClass}>
                        {pools.map((pool) => (
                            <TicketPoolRow
                                key={pool.ticketPoolId}
                                pool={pool}
                                quantity={selected[pool.ticketPoolId] ?? 0}
                                onQuantityChange={handleQuantityChange}
                            />
                        ))}
                    </div>

                    <div className={footerClass}>
                        <div className={summaryClass}>
                            {t("events.details.total")}:
                            <span className={totalPriceClass}>
                                <EventPrice amount={totalPrice} currency={currency}/>
                            </span>
                        </div>

                        <button
                            type="button"
                            disabled={totalTickets === 0}
                            className={buyButtonClass}
                        >
                            {t("events.details.buyTickets")}
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}