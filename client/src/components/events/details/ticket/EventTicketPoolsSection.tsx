import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { TicketPool } from "../../../../types/event-details.types.ts";
import { TicketPoolRow } from "./TicketPoolRow.tsx";
import { TicketPoolsSummaryFooter } from "./TicketPoolsSummaryFooter.tsx";

export interface EventTicketPoolsSectionProps {
    pools: TicketPool[];
}

export function EventTicketPoolsSection({ pools }: EventTicketPoolsSectionProps) {
    const { t } = useTranslation();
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

                    <TicketPoolsSummaryFooter
                        totalPrice={totalPrice}
                        currency={currency}
                        totalTickets={totalTickets}
                    />
                </>
            )}
        </section>
    );
}