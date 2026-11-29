import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";
import { registerUser } from "../services/authService.ts";

const REGISTER_FIELDS = [
    { id: "first-name", name: "first_name", type: "text", label: "Imię" },
    { id: "last-name", name: "last_name", type: "text", label: "Nazwisko" },
    { id: "register-email", name: "email", type: "email", label: "E-mail" },
    { id: "phone", name: "phone_number", type: "tel", label: "Telefon (opcjonalnie)" },
    { id: "register-password", name: "password", type: "password", label: "Hasło" },
    { id: "confirm-password", name: "confirm_password", type: "password", label: "Powtórz hasło" },
] as const;

export default function RegisterPage() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrors({});
        setGeneralError(null);
        setIsSubmitting(true);

        const result = await registerUser(new FormData(event.currentTarget));
        setIsSubmitting(false);

        if (result.ok) {
            navigate("/login", {
                state: { successMessage: "Konto utworzone. Możesz się zalogować." },
            });
            return;
        }

        if ("validationErrors" in result) {
            setErrors(result.validationErrors);
        } else {
            setGeneralError(result.generalError);
        }
    }

    return (
        <>
            <h2 className="mt-0 mb-3 text-xl font-bold">Rejestracja</h2>

            <form onSubmit={handleSubmit} noValidate>
                {REGISTER_FIELDS.map((field) => (
                    <FormInput
                        key={field.id}
                        {...field}
                        error={errors[field.name]}
                    />
                ))}

                {generalError && (
                    <p className="text-red-600 text-xs mt-3">{generalError}</p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222] disabled:opacity-50"
                >
                    {isSubmitting ? "Tworzenie konta..." : "Załóż konto"}
                </button>
            </form>
        </>
    );
}