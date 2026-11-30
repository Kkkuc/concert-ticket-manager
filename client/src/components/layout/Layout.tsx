import { Outlet } from "react-router";
import Navbar from "./Navbar.tsx";
import Footer from "./Footer.tsx";

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-[#f5f5f5] text-[#222] font-sans">
            <Navbar />

            <main className="flex-1 w-full max-w-5xl mx-auto pt-24 pb-12 px-4">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}