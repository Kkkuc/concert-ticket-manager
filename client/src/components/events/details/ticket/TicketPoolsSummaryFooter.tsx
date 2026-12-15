import { useTranslation } from "react-i18next";
import { EventPrice } from "../../main-page/EventPrice.tsx";

export interface TicketPoolsSummaryFooterProps {
    totalPrice: number;
    currency: string;
    totalTickets: number;
    onBuyClick?: () => void;
}

const footerClass = "mt-4 pt-4 border-t border-[#ddd] flex items-center justify-between gap-4";
const summaryClass = "text-sm text-[#555]";
const totalPriceClass = "text-base font-bold text-[#222] ml-1.5";
const buyButtonClass =
    "px-5 py-2.5 bg-[#222] text-white rounded-[3px] text-sm font-bold cursor-pointer transition-colors hover:bg-[#333] disabled:opacity-40 disabled:cursor-not-allowed";

export function TicketPoolsSummaryFooter({
                                             totalPrice,
                                             currency,
                                             totalTickets,
                                             onBuyClick,
                                         }: TicketPoolsSummaryFooterProps) {
    const { t } = useTranslation();

    return (
        <div className={footerClass}>
            <div className={summaryClass}>
                {t("events.details.total")}:
                <span className={totalPriceClass}>
                    <EventPrice amount={totalPrice} currency={currency} />
                </span>
            </div>

            <button
                type="button"
                disabled={totalTickets === 0}
                onClick={onBuyClick}
                className={buyButtonClass}
            >
                {t("events.details.buyTickets")}
            </button>
        </div>
    );
}