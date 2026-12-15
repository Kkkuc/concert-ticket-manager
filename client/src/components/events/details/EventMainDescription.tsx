import { useTranslation } from "react-i18next";

export interface EventMainDescriptionProps {
    description?: string | null;
}

const descriptionClass = "text-sm text-[#444] leading-relaxed whitespace-pre-line mt-4 pt-4 border-t border-[#eee]";
const emptyClass = "text-sm text-[#777] italic mt-4 pt-4 border-t border-[#eee]";

export function EventMainDescription({ description }: EventMainDescriptionProps) {
    const { t } = useTranslation();

    if (!description) {
        return <p className={emptyClass}>{t("events.details.noDescription")}</p>;
    }

    return <p className={descriptionClass}>{description}</p>;
}