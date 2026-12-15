import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";
import { loginUser, type GeneralError } from "../services/authService.ts";
import { useTranslation } from "react-i18next";

const LOGIN_FIELDS = [
    { id: "login-email", name: "email", type: "email", labelKey: "auth.email" },
    { id: "login-password", name: "password", type: "password", labelKey: "auth.password" },
] as const;

export default function LoginPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const successMessage = (location.state as { successMessage?: string } | null)
        ?.successMessage;

    const [passwordError, setPasswordError] = useState<string | undefined>();
    const [generalError, setGeneralError] = useState<GeneralError | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPasswordError(undefined);
        setGeneralError(null);
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);

        const result = await loginUser({
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
        });

        setIsSubmitting(false);

        if (result.ok) {
            navigate("/");
            return;
        }

        if ("credentialsError" in result) {
            setPasswordError(result.credentialsError);
        } else {
            setGeneralError(result.generalError);
        }
    }

    const headingClass = "mt-0 mb-3 text-xl font-bold";
    const errorClass = "text-red-600 text-xs mt-3";
    const successClass = "text-green-700 text-[13px] mt-3";
    const submitButtonClass =
        "w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222] disabled:opacity-50";

    return (
        <>
            <h2 className={headingClass}>
                {t("auth.loginTitle")}
            </h2>

            <form onSubmit={handleSubmit} noValidate>
                {LOGIN_FIELDS.map((field) => (
                    <FormInput
                        key={field.id}
                        id={field.id}
                        name={field.name}
                        type={field.type}
                        label={t(field.labelKey)}
                        error={
                            field.name === "password" && passwordError
                                ? t(passwordError)
                                : undefined
                        }
                    />
                ))}

                {generalError && (
                    <p className={errorClass}>
                        {t(generalError.key, generalError.params ?? {})}
                    </p>
                )}

                {successMessage && !passwordError && !generalError && (
                    <p className={successClass}>
                        {successMessage}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={submitButtonClass}
                >
                    {isSubmitting ? t("auth.submittingLogin") : t("auth.submitLogin")}
                </button>
            </form>
        </>
    );
}