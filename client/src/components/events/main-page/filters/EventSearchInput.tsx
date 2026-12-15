import { useTranslation } from "react-i18next";

export interface EventSearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

const inputClass =
    "box-border w-full lg:col-span-2 p-2.5 bg-white border border-[#aaa] rounded-[3px] text-sm text-[#222] focus:border-[#333] focus:outline-none";

export function EventSearchInput({ value, onChange }: EventSearchInputProps) {
    const { t } = useTranslation();

    return (
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t("events.filters.searchPlaceholder")}
            className={inputClass}
        />
    );
}