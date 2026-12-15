import { useTranslation } from "react-i18next";
import { EventSearchInput } from "./EventSearchInput.tsx";
import { EventFilterSelect } from "./EventFilterSelect.tsx";
import { EventResetButton } from "./EventResetButton.tsx";
import type {EventFilters} from "../../../../types/event.types.ts";
import {useState} from "react";
import {EventFiltersCollapseButton} from "./EventFiltersCollapseButton.tsx";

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



export function EventFiltersBar(props: EventFiltersBarProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { t } = useTranslation();
    const hasActiveFilters = Boolean(
        props.search || props.city || props.category || props.sort !== "asc"
    );

    const wrapperClass =
        "sticky top-20 z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-white border border-[#ddd] rounded-[3px] p-4 mb-6 shadow-sm";
    const searchRowClass = "flex gap-2 lg:col-span-2";
    const collapsibleGroupClass = isExpanded
        ? "grid grid-cols-1 gap-3 sm:contents"
        : "hidden sm:contents";
    const sortGroupClass = "flex gap-2";

    return (
        <div className={wrapperClass}>
            <div className={searchRowClass}>
                <EventSearchInput value={props.search} onChange={props.onSearchChange} />
                <EventFiltersCollapseButton
                    isExpanded={isExpanded}
                    onToggle={() => setIsExpanded((prev) => !prev)}
                />
            </div>

            <div className={collapsibleGroupClass}>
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
        </div>
    );
}