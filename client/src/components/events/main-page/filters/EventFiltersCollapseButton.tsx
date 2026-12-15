import { useTranslation } from "react-i18next";

export interface EventFiltersToggleButtonProps {
    isExpanded: boolean;
    onToggle: () => void;
}

const buttonClass =
    "sm:hidden px-3 py-2 bg-[#eee] text-[#222] border border-[#ccc] rounded-[3px] text-sm cursor-pointer transition-colors hover:bg-[#e2e2e2] shrink-0";

export function EventFiltersCollapseButton({ isExpanded, onToggle }: EventFiltersToggleButtonProps) {
    const { t } = useTranslation();

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            title={isExpanded ? t("events.filters.collapse") : t("events.filters.expand")}
            className={buttonClass}
        >
            {isExpanded ? "▲" : "▼"}
        </button>
    );
}