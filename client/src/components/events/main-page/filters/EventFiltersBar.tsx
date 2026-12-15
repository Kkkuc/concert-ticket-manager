import { useTranslation } from "react-i18next";
import { EventSearchInput } from "./EventSearchInput.tsx";
import { EventFilterSelect } from "./EventFilterSelect.tsx";
import { EventResetButton } from "./EventResetButton.tsx";
import type {EventFilters} from "../../../../types/event.types.ts";

export interface EventFiltersBarProps {
    filters: EventFilters;
    search: string;
    city: string;
    category: string;
    sort: "asc" | "desc";
    onSearchChange: (value: string) => void;
    onCityChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onSortChange: (value: "asc" | "desc") => void;
    onReset: () => void;
}

const wrapperClass =
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-white border border-[#ddd] rounded-[3px] p-4 mb-6";
const sortGroupClass = "flex gap-2";

export function EventFiltersBar(props: EventFiltersBarProps) {
    const { t } = useTranslation();
    const hasActiveFilters = Boolean(props.search || props.city || props.category || props.sort !== "asc");

    return (
        <div className={wrapperClass}>
            <EventSearchInput value={props.search} onChange={props.onSearchChange} />

            <EventFilterSelect
                value={props.city}
                options={props.filters.cities.map((c) => ({ value: c, label: c }))}
                placeholder={t("events.filters.allCities")}
                onChange={props.onCityChange}
            />

            <EventFilterSelect
                value={props.category}
                options={props.filters.categories.map((c) => ({ value: c, label: c }))}
                placeholder={t("events.filters.allCategories")}
                onChange={props.onCategoryChange}
            />

            <div className={sortGroupClass}>
                <EventFilterSelect
                    value={props.sort}
                    options={[
                        { value: "asc", label: t("events.filters.sortAsc") },
                        { value: "desc", label: t("events.filters.sortDesc") },
                    ]}
                    onChange={(val) => props.onSortChange(val as "asc" | "desc")}
                />
                <EventResetButton visible={hasActiveFilters} onClick={props.onReset} />
            </div>
        </div>
    );
}