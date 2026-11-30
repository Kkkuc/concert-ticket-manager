import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import AuthTabs from "./AuthTabs.tsx";

function AuthLayout() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-[#f5f5f5] text-[#222] font-sans py-10 px-4">
            <main className="max-w-100 mx-auto">
                <h1 className="text-2xl font-bold text-center mb-6">
                    {t("auth.systemTitle")}
                </h1>

                <AuthTabs/>

                <section className="bg-white border border-[#ddd] p-5 mb-5">
                    <Outlet/>
                </section>
            </main>
        </div>
    );
}

export default AuthLayout