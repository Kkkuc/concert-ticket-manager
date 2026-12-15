import { useTranslation } from "react-i18next";

export interface EventResetButtonProps {
    visible: boolean;
    onClick: () => void;
}

const buttonClass =
    "px-3 py-2 bg-[#eee] text-[#222] border border-[#ccc] rounded-[3px] text-sm cursor-pointer transition-colors hover:bg-[#e2e2e2]";

export function EventResetButton({ visible, onClick }: EventResetButtonProps) {
    const { t } = useTranslation();
    if (!visible) return null;

    return (
        <button type="button" onClick={onClick} title={t("events.filters.clearFilters")} className={buttonClass}>
            ✕
        </button>
    );
}