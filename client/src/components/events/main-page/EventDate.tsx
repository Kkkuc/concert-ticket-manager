import { useTranslation } from "react-i18next";

export interface EventDateProps {
    date: string;
}

export function EventDate({ date }: EventDateProps) {
    const { i18n } = useTranslation();

    const formattedDate = new Intl.DateTimeFormat(i18n.language || "pl-PL", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));

    return <time dateTime={date}>{formattedDate}</time>;
}