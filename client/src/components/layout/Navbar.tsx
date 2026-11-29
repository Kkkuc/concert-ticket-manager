import { Link } from "react-router";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton.tsx";

export default function Navbar() {
    const buttons: NavbarButtonInterface[] = [
        { id: 0, to: "/login", text: "Logowanie" },
        { id: 1, to: "/register", text: "Załóż konto", variant: "primary" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#ddd] z-50">
            <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-lg font-bold tracking-tight text-[#222] hover:opacity-80"
                >
                    ConcertTicketManager
                </Link>

                <nav className="flex items-center gap-2">
                    {buttons.map((button) => (
                        <NavbarButton key={button.id} {...button} />
                    ))}
                </nav>
            </div>
        </header>
    );
}