import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";

export default function RegisterPage() {
    const navigate = useNavigate();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrors({});
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                body: formData,
            });

            if (response.status === 422) {
                const validationErrors = await response.json();
                setErrors(validationErrors);
                return;
            }

            if (response.ok) {
                navigate("/login", {
                    state: {
                        successMessage:
                            "Konto utworzone. Możesz się zalogować.",
                    },
                });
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
            <h2 className="mt-0 mb-3 text-xl font-bold">Rejestracja</h2>

            <form onSubmit={handleSubmit} noValidate>
                <FormInput
                    id="first-name"
                    name="first_name"
                    type="text"
                    label="Imię"
                    error={errors.first_name}
                />

                <FormInput
                    id="last-name"
                    name="last_name"
                    type="text"
                    label="Nazwisko"
                    error={errors.last_name}
                />

                <FormInput
                    id="register-email"
                    name="email"
                    type="email"
                    label="E-mail"
                    error={errors.email}
                />

                <FormInput
                    id="phone"
                    name="phone_number"
                    type="tel"
                    label="Telefon (opcjonalnie)"
                    error={errors.phone_number}
                />

                <FormInput
                    id="register-password"
                    name="password"
                    type="password"
                    label="Hasło"
                    error={errors.password}
                />

                <FormInput
                    id="confirm-password"
                    name="confirm_password"
                    type="password"
                    label="Powtórz hasło"
                    error={errors.confirm_password}
                />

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