import type { ReactNode } from "react";

export interface NotFoundCardProps {
    children: ReactNode;
}

export function NotFoundCard({ children }: NotFoundCardProps) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5] text-[#222] font-sans px-4">
            <div className="max-w-100 w-full bg-white border border-[#ddd] p-8 text-center">
                {children}
            </div>
        </div>
    );
}