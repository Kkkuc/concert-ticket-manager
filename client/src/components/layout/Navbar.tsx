import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton.tsx";
import { useTranslation } from "react-i18next";
import { UserMenu } from "./UserMenu.tsx";
import { getCurrentUser, logoutUser } from "../../services/authService.ts";

export default function Navbar() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        let isMounted = true;

        getCurrentUser().then((user) => {
            if (isMounted) {
                setIsLoggedIn(user !== null);
            }
        });

        return () => {
            isMounted = false;
        };
    }, [location.pathname]);

    const buttons: NavbarButtonInterface[] = [
        { id: 0, to: "/login", text: t("nav.login") },
        { id: 1, to: "/register", text: t("nav.register"), variant: "primary" },
    ];

    async function handleLogout() {
        try {
            await logoutUser();
        } finally {
            setIsLoggedIn(false);
            navigate("/login");
        }
    }

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#ddd] z-50">
            <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-lg font-bold tracking-tight text-[#222] hover:opacity-80"
                >
                    {t("nav.systemTitle")}
                </Link>

                <nav className="flex items-center gap-2">
                    {isLoggedIn ? (
                        <UserMenu onLogout={handleLogout} />
                    ) : (
                        buttons.map((button) => (
                            <NavbarButton key={button.id} {...button} />
                        ))
                    )}
                </nav>
            </div>
        </header>
    );
}