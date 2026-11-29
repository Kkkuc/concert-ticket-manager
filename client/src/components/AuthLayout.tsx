import { NavLink, Outlet } from "react-router";

export default function AuthLayout() {
    const getTabClass = ({ isActive }: { isActive: boolean }) =>
        `flex-1 text-center p-3 border border-[#ccc] cursor-pointer transition-colors ${
            isActive
                ? "bg-[#333] text-white border-[#333]"
                : "bg-[#eee] text-[#222] hover:bg-[#e2e2e2]"
        }`;

    return (
        <div className="min-h-screen bg-[#f5f5f5] text-[#222] font-sans py-10 px-4">
            <main className="max-w-[400px] mx-auto">
                <h1 className="text-2xl font-bold text-center mb-6">
                    System obsługi koncertów
                </h1>

                <div className="flex mb-[15px]">
                    <NavLink to="/register" className={getTabClass}>
                        Rejestracja
                    </NavLink>
                    <NavLink to="/login" className={getTabClass}>
                        Logowanie
                    </NavLink>
                </div>

                <section className="bg-white border border-[#ddd] p-5 mb-5">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}