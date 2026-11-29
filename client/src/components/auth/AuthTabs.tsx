import { AuthTabButton, type AuthTabButtonInterface } from "./AuthTabButton.tsx";

export default function AuthTabs() {
    const tabs: AuthTabButtonInterface[] = [
        { id: 0, to: "/register", text: "Rejestracja" },
        { id: 1, to: "/login", text: "Logowanie" },
    ];

    return (
        <div className="flex mb-3.75">
            {tabs.map((tab) => (
                <AuthTabButton key={tab.id} {...tab} />
            ))}
        </div>
    );
}