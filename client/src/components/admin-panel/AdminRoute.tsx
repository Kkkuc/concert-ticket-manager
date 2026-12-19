import { useEffect, useState } from "react";
import { getCurrentUser, type CurrentUser } from "../../services/authService.ts";
import { Outlet } from "react-router";
import NotFound from "../../pages/NotFound.tsx";

export function AdminRoute() {
    const [user, setUser] = useState<CurrentUser | null | undefined>(undefined);

    useEffect(() => {
        getCurrentUser().then(setUser);
    }, []);
    
    if (user === undefined) {
        return null;
    }
    
    if (!user || user.role.toUpperCase() !== "ADMIN") {
        return <NotFound />;
    }

    return <Outlet />;
}