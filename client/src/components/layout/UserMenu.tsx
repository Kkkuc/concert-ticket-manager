import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export interface UserMenuProps {
    onLogout: () => void;
}

export function UserMenu({ onLogout }: UserMenuProps) {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const wrapperClass = "relative";
    const triggerButtonClass =
        "flex items-center gap-1.5 px-3 py-1.5 border border-[#ccc] rounded-[3px] text-sm font-medium text-[#222] bg-white hover:bg-[#f5f5f5] cursor-pointer";
    const arrowClass = "text-[10px]";
    const dropdownClass =
        "absolute right-0 mt-1.5 w-44 bg-white border border-[#ddd] rounded-[3px] shadow-sm py-1 z-50";
    const logoutButtonClass =
        "w-full text-left px-3.5 py-2 text-sm text-red-600 hover:bg-[#f5f5f5] cursor-pointer";

    return (
        <div ref={menuRef} className={wrapperClass}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={triggerButtonClass}
            >
                <span>{t("nav.myAccount")}</span>
                <span className={arrowClass}>{isOpen ? "▲" : "▼"}</span>
            </button>

            {isOpen && (
                <div className={dropdownClass}>
                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                            onLogout();
                        }}
                        className={logoutButtonClass}
                    >
                        {t("nav.logout")}
                    </button>
                </div>
            )}
        </div>
    );
}