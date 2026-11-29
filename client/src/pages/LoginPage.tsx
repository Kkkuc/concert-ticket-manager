import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const successMessage = (location.state as { successMessage?: string } | null)
        ?.successMessage;

    const [passwordError, setPasswordError] = useState<string | undefined>();
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPasswordError(undefined);
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                body: formData,
            });

            if (response.status === 401) {
                const result = await response.json();
                setPasswordError(result.error);
                return;
            }

            if (response.ok) {
                const result = await response.json();

                if (result.token) {
                    localStorage.setItem("token", result.token);
                    navigate("/");
                } else {
                    alert("Serwer nie zwrócił tokenu JWT.");
                }
                return;
            }

            alert(`Błąd serwera: ${response.status}`);
        } catch (error) {
            console.error(error);
            alert("Nie udało się połączyć z serwerem.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <h2 className="mt-0 mb-3 text-xl font-bold">Logowanie</h2>

            <form onSubmit={handleSubmit} noValidate>
                <FormInput
                    id="login-email"
                    name="email"
                    type="email"
                    label="E-mail"
                />

                <FormInput
                    id="login-password"
                    name="password"
                    type="password"
                    label="Hasło"
                    error={passwordError}
                />

                {successMessage && !passwordError && (
                    <p className="text-green-700 text-[13px] mt-3">
                        {successMessage}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222] disabled:opacity-50"
                >
                    {isSubmitting ? "Logowanie..." : "Zaloguj się"}
                </button>
            </form>
        </>
    );
}