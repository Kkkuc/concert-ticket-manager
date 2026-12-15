import type { ReactNode } from "react";

export interface EventDetailRowProps {
    label: string;
    children: ReactNode;
}

const rowClass = "py-3 first:pt-0 last:pb-0 flex flex-col gap-0.5";
const labelClass = "text-[11px] font-bold uppercase tracking-wider text-[#777]";
const valueClass = "text-sm font-medium text-[#222]";

export function EventDetailRow({ label, children }: EventDetailRowProps) {
    return (
        <div className={rowClass}>
            <span className={labelClass}>{label}</span>
            <div className={valueClass}>{children}</div>
        </div>
    );
}