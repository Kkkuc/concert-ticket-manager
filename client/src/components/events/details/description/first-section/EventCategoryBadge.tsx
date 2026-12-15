export interface EventCategoryBadgeProps {
    category: string;
}

const badgeClass =
    "inline-block px-2 py-0.5 bg-[#eee] border border-[#ccc] rounded-[3px] text-xs font-bold text-[#333] mb-2";

export function EventCategoryBadge({ category }: EventCategoryBadgeProps) {
    return <span className={badgeClass}>{category}</span>;
}