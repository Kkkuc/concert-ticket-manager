import { useEffect, useState } from "react";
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

    return (
        <div>
            {user && (
                <p className={greetingClass}>
                    Cześć, {user.firstName} {user.lastName}
                </p>
            )}
            Home page
            <p>{message}</p>
        </div>
    );
}