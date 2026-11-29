import { Outlet } from "react-router";

export default function Layout() {
    return (
        <div className="bg-slate-50 dark:bg-slate-500 dark:text-slate-50 min-h-screen">
            <main className="pt-20">
                <Outlet />
                aaa
            </main>
        </div>
    );
}
