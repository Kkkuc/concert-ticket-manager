export interface RegisterPayload {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    password: string;
    confirmPassword: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export type RegisterResult =
    | { ok: true }
    | { ok: false; validationErrors: Record<string, string> }
    | { ok: false; generalError: string };

export async function registerUser(
    payload: RegisterPayload
): Promise<RegisterResult> {
    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            return { ok: true };
        }

        if (response.status === 422) {
            const validationErrors = await response.json();
            return { ok: false, validationErrors };
        }

        return {
            ok: false,
            generalError: `Wystąpił błąd serwera (${response.status}).`,
        };
    } catch {
        return {
            ok: false,
            generalError: "Nie udało się połączyć z serwerem.",
        };
    }
}

export type LoginResult =
    | { ok: true; token: string }
    | { ok: false; credentialsError: string }
    | { ok: false; generalError: string };

export async function loginUser(payload: LoginPayload): Promise<LoginResult> {
    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (response.status === 401) {
            const result = await response.json();
            return {
                ok: false,
                credentialsError: result.error ?? "Nieprawidłowy e-mail lub hasło.",
            };
        }

        if (response.ok) {
            const result = await response.json();

            if (!result.token) {
                return {
                    ok: false,
                    generalError: "Serwer nie zwrócił tokenu JWT.",
                };
            }

            return { ok: true, token: result.token };
        }

        return {
            ok: false,
            generalError: `Wystąpił błąd serwera (${response.status}).`,
        };
    } catch {
        return {
            ok: false,
            generalError: "Nie udało się połączyć z serwerem.",
        };
    }
}