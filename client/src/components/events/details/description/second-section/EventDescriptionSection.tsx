import { useTranslation } from "react-i18next";

export interface EventDescriptionSectionProps {
    description?: string | null;
}

const sectionClass = "bg-white border border-[#ddd] rounded-[3px] p-5";
const headingClass = "text-base font-bold text-[#222] mb-2";
const textClass = "text-sm text-[#444] leading-relaxed whitespace-pre-line";
const emptyClass = "text-sm text-[#777] italic";

export function EventDescriptionSection({ description }: EventDescriptionSectionProps) {
    const { t } = useTranslation();

    return (
        <section className={sectionClass}>
            <h2 className={headingClass}>{t("events.details.description")}</h2>
            {description ? (
                <p className={textClass}>{description}</p>
            ) : (
                <p className={emptyClass}>{t("events.details.noDescription")}</p>
            )}
        </section>
    );
}