import { Link, NavLink, Outlet } from "react-router";

export default function Layout() {
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-3 py-2 rounded-[3px] text-sm font-medium transition-colors ${
            isActive
                ? "bg-[#333] text-white"
                : "text-[#444] hover:bg-[#eee] hover:text-[#111]"
        }`;

    return (
        <div className="min-h-screen flex flex-col bg-[#f5f5f5] text-[#222] font-sans">
            <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#ddd] z-50">
                <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between">
                    <Link
                        to="/"
                        className="text-lg font-bold tracking-tight text-[#222] hover:opacity-80"
                    >
                        ConcertTicketManager
                    </Link>

                    <nav className="flex items-center gap-2">
                        <NavLink to="/login" className={navLinkClass}>
                            Logowanie
                        </NavLink>
                        <Link
                            to="/register"
                            className="ml-1 px-4 py-2 rounded-[3px] text-sm font-medium bg-[#333] text-white hover:bg-[#222] transition-colors"
                        >
                            Załóż konto
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1 w-full max-w-5xl mx-auto pt-24 pb-12 px-4">
                <Outlet />
            </main>

            <footer className="bg-white border-t border-[#ddd] py-4 text-center text-xs text-[#666]">
                &copy; {new Date().getFullYear()} System obsługi koncertów
            </footer>
        </div>
    );
}