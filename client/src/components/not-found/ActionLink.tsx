import { Link } from "react-router";

export interface ActionLinkProps {
    to: string;
    text: string;
}

export function ActionLink({ to, text }: ActionLinkProps) {
    const linkClass =
        "inline-block w-full p-2.5 bg-[#333] text-white text-sm font-medium hover:bg-[#222] transition-colors";

    return (
        <Link to={to} className={linkClass}>
            {text}
        </Link>
    );
}