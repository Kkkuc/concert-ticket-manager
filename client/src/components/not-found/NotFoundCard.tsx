import type { ReactNode } from "react";

export interface NotFoundCardProps {
    children: ReactNode;
}

export function NotFoundCard({ children }: NotFoundCardProps) {
    const wrapperClass =
        "min-h-screen flex items-center justify-center bg-[#f5f5f5] text-[#222] font-sans px-4";
    const cardClass =
        "max-w-100 w-full bg-white border border-[#ddd] p-8 text-center";

    return (
        <div className={wrapperClass}>
            <div className={cardClass}>
                {children}
            </div>
        </div>
    );
}