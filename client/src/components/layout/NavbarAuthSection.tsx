import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton.tsx";
import { UserMenu } from "./UserMenu.tsx";
import { getCurrentUser, logoutUser } from "../../services/authService.ts";

export function NavbarAuthSection() {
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

    const navClass = "flex items-center gap-2";

    return (
        <nav className={navClass}>
            {isLoggedIn ? (
                <UserMenu onLogout={handleLogout} />
            ) : (
                buttons.map((button) => (
                    <NavbarButton key={button.id} {...button} />
                ))
            )}
        </nav>
    );
}