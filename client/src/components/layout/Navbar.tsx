import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { NavbarAuthSection } from "./NavbarAuthSection.tsx";

export default function Navbar() {
    const { t } = useTranslation();

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#ddd] z-50">
            <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between">
                <Link
                    to="/"
                    className="text-lg font-bold tracking-tight text-[#222] hover:opacity-80"
                >
                    {t("nav.systemTitle")}
                </Link>

                <NavbarAuthSection />
            </div>
        </header>
    );
}