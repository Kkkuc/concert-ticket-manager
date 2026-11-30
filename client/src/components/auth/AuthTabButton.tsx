import { NavLink } from "react-router";

export interface AuthTabButtonInterface {
    id: number;
    to: string;
    text: string;
}

export function AuthTabButton({ to, text }: AuthTabButtonInterface) {
    const getTabClass = ({ isActive }: { isActive: boolean }) =>
        `flex-1 text-center p-3 border border-[#ccc] cursor-pointer transition-colors ${
            isActive
                ? "bg-[#333] text-white border-[#333]"
                : "bg-[#eee] text-[#222] hover:bg-[#e2e2e2]"
        }`;

    return (
        <NavLink to={to} className={getTabClass}>
            {text}
        </NavLink>
    );
}