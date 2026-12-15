import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { FormInput } from "../components/auth/FormInput.tsx";
import { registerUser, type GeneralError } from "../services/authService.ts";
import { useTranslation } from "react-i18next";

const REGISTER_FIELDS = [
    { id: "first-name", name: "firstName", type: "text", labelKey: "auth.firstName" },
    { id: "last-name", name: "lastName", type: "text", labelKey: "auth.lastName" },
    { id: "register-email", name: "email", type: "email", labelKey: "auth.email" },
    { id: "phone", name: "phoneNumber", type: "tel", labelKey: "auth.phone" },
    { id: "register-password", name: "password", type: "password", labelKey: "auth.password" },
    { id: "confirm-password", name: "confirmPassword", type: "password", labelKey: "auth.confirmPassword" },
] as const;

const COORDINATOR_FIELDS = [
    {id: "organization-name", name: "organizationName", type: "text", labelKey: "auth.organizationName" },
    {id: "nip", name: "nip", type: "text", labelKey: "auth.nip"},
    { id: "bank-account-number", name: "bankAccountNumber", type: "text", labelKey: "auth.bankAccountNumber" },
] as const;

export default function RegisterPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState<GeneralError | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isCoordinator, setIsCoordinator] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrors({});
        setGeneralError(null);
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        console.log("Bank account length:",
            String(formData.get("bankAccountNumber") ?? "").length
        );

        const result = await registerUser({
            firstName: String(formData.get("firstName") ?? ""),
            lastName: String(formData.get("lastName") ?? ""),
            email: String(formData.get("email") ?? ""),
            phoneNumber: String(formData.get("phoneNumber") ?? "") || undefined,
            password: String(formData.get("password") ?? ""),
            confirmPassword: String(formData.get("confirmPassword") ?? ""),
            
            isCoordinator,
            organizationName: isCoordinator ? String(formData.get("organizationName") ?? "") : undefined,
            nip: isCoordinator ? String(formData.get("nip") ?? "") : undefined,
            bankAccountNumber:  isCoordinator ? String(formData.get("bankAccountNumber") ?? "") : undefined,
        });

        setIsSubmitting(false);

        if (result.ok) {
            navigate("/login", {
                state: { successMessage: t("auth.accountCreated") },
            });
            return;
        }

        if ("validationErrors" in result) {
            setErrors(result.validationErrors);
        } else {
            setGeneralError(result.generalError);
        }
    }

    const headingClass = "mt-0 mb-3 text-xl font-bold";
    const errorClass = "text-red-600 text-xs mt-3";
    const submitButtonClass =
        "w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222] disabled:opacity-50";

    return (
        <>
            <h2 className={headingClass}>
                {t("auth.registerTitle")}
            </h2>

            <form onSubmit={handleSubmit} noValidate>
                {REGISTER_FIELDS.map((field) => (
                    <FormInput
                        key={field.id}
                        id={field.id}
                        name={field.name}
                        type={field.type}
                        label={t(field.labelKey)}
                        error={errors[field.name] ? t(errors[field.name]) : undefined}
                    />
                ))}

                <label>
                    <input type="checkbox" 
                           name ="isCoordinator" 
                           checked={isCoordinator} 
                           onChange={(e) => setIsCoordinator(e.target.checked)} />
                    {t("auth.isCoordinator")}
                </label>

                {isCoordinator && COORDINATOR_FIELDS.map((field) => (
                    <FormInput
                        key={field.id}
                        id={field.id}
                        name={field.name}
                        type={field.type}
                        label={t(field.labelKey)}
                        error={errors[field.name] ? t(errors[field.name]) : undefined}
                    />
                ))}
                
                {generalError && (
                    <p className={errorClass}>
                        {t(generalError.key, generalError.params ?? {})}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={submitButtonClass}
                >
                    {isSubmitting
                        ? t("auth.submittingRegister")
                        : t("auth.submitRegister")}
                </button>
            </form>
        </>
    );
}