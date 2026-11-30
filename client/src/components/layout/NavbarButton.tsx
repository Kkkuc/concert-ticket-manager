import { NavLink } from "react-router";

export interface NavbarButtonInterface {
    id: number;
    to: string;
    text: string;
    variant?: "default" | "primary";
    end?: boolean;
}

export function NavbarButton({
                                 to,
                                 text,
                                 variant = "default",
                                 end = false,
                             }: NavbarButtonInterface) {
    const getButtonClass = ({ isActive }: { isActive: boolean }) => {
        const base =
            "px-3 py-2 rounded-[3px] text-sm font-medium transition-colors";

        if (variant === "primary") {
            return `${base} ml-1 px-4 bg-[#333] text-white hover:bg-[#222]`;
        }

        return `${base} ${
            isActive
                ? "bg-[#333] text-white"
                : "text-[#444] hover:bg-[#eee] hover:text-[#111]"
        }`;
    };

    return (
        <NavLink to={to} end={end} className={getButtonClass}>
            {text}
        </NavLink>
    );
}