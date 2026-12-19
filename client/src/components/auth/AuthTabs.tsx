import { AuthTabButton, type AuthTabButtonInterface } from "./AuthTabButton.tsx";
import { useTranslation } from "react-i18next";

export default function AuthTabs() {
    const { t } = useTranslation();

    const tabs: AuthTabButtonInterface[] = [
        { id: 0, to: "/register", text: t("auth.registerTitle") },
        { id: 1, to: "/login", text: t("auth.loginTitle") },
    ];

    const containerClass = "flex mb-3.75";

    return (
        <div className={containerClass}>
            {tabs.map((tab) => (
                <AuthTabButton key={tab.id} {...tab} />
            ))}
        </div>
    );
}