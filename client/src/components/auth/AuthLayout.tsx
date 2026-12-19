import { Outlet } from "react-router";
import { useTranslation } from "react-i18next";
import AuthTabs from "./AuthTabs.tsx";

function AuthLayout() {
    const { t } = useTranslation();

    const wrapperClass = "min-h-screen bg-[#f5f5f5] text-[#222] font-sans py-10 px-4";
    const mainClass = "max-w-100 mx-auto";
    const titleClass = "text-2xl font-bold text-center mb-6";
    const sectionClass = "bg-white border border-[#ddd] p-5 mb-5";

    return (
        <div className={wrapperClass}>
            <main className={mainClass}>
                <h1 className={titleClass}>
                    {t("auth.systemTitle")}
                </h1>

                <AuthTabs />

                <section className={sectionClass}>
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default AuthLayout;