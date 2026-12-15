import { useTranslation } from "react-i18next";

export interface EventPriceProps {
    amount: number | null;
    currency?: string | null;
    prefix?: boolean;
}

export function EventPrice({ amount, currency, prefix = false }: EventPriceProps) {
    const { t, i18n } = useTranslation();

    if (amount === null || !currency) {
        return <span>{t("events.price.noPools")}</span>;
    }

    const formattedPrice = new Intl.NumberFormat(i18n.language || "pl-PL", {
        style: "currency",
        currency,
    }).format(amount);

    return (
        <span>
            {prefix ? t("events.price.from", { price: formattedPrice }) : formattedPrice}
        </span>
    );
}