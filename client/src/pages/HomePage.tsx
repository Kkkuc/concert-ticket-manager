import { useEffect, useState } from "react";
import { Link } from "react-router";
import { type CurrentUser, getCurrentUser } from "../services/authService.ts";
import { apiClient } from "../api/apiClient.ts";

export default function HomePage() {
    const [message, setMessage] = useState("");
    const [user, setUser] = useState<CurrentUser | null>(null);

    useEffect(() => {
        apiClient.get<{ message: string }>("/home").then((res) => setMessage(res.data.message));
        getCurrentUser().then(setUser);
    }, []);

    const greetingClass = "font-semibold text-green-700 mb-2";
    const buttonClass =
        "inline-block border-2 border-gray-700";

    //TODO: needs to have some event button made, my idea is to add recent events list on home page and button above it
    return (
        <div>
            {user && (
                <p className={greetingClass}>
                    Cześć, {user.firstName} {user.lastName}
                </p>
            )}
            <h1>Home page</h1>
            <p>{message}</p>

            <Link to="/events" className={buttonClass}>
                Przeglądaj wydarzenia
            </Link>
        </div>
    );
}