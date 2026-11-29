import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";
import { loginUser } from "../services/authService.ts";

const LOGIN_FIELDS = [
    { id: "login-email", name: "email", type: "email", label: "E-mail" },
    { id: "login-password", name: "password", type: "password", label: "Hasło" },
] as const;

export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const successMessage = (location.state as { successMessage?: string } | null)
        ?.successMessage;

    const [passwordError, setPasswordError] = useState<string | undefined>();
    const [generalError, setGeneralError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPasswordError(undefined);
        setGeneralError(null);
        setIsSubmitting(true);

        const result = await loginUser(new FormData(event.currentTarget));
        setIsSubmitting(false);

        if (result.ok) {
            localStorage.setItem("token", result.token);
            navigate("/");
            return;
        }

        if ("credentialsError" in result) {
            setPasswordError(result.credentialsError);
        } else {
            setGeneralError(result.generalError);
        }
    }

    return (
        <>
            <h2 className="mt-0 mb-3 text-xl font-bold">Logowanie</h2>

            <form onSubmit={handleSubmit} noValidate>
                {LOGIN_FIELDS.map((field) => (
                    <FormInput
                        key={field.id}
                        {...field}
                        error={field.name === "password" ? passwordError : undefined}
                    />
                ))}

                {generalError && (
                    <p className="text-red-600 text-xs mt-3">{generalError}</p>
                )}

                {successMessage && !passwordError && !generalError && (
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