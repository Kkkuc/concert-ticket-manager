export type RegisterResult =
    | { ok: true }
    | { ok: false; validationErrors: Record<string, string> }
    | { ok: false; generalError: string };

export async function registerUser(formData: FormData): Promise<RegisterResult> {
    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            body: formData,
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