import type { InputHTMLAttributes } from "react";

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    label: string;
    error?: string;
}

export function FormInput({ id, label, error, ...props }: FormInputProps) {
    const borderClass = error
        ? "border-2 border-red-600"
        : "border border-[#aaa] focus:border-[#333]";

    const labelClass = "block mt-3 mb-1.25";
    const inputClass = `box-border w-full p-2.25 rounded-[3px] focus:outline-none ${borderClass}`;
    const errorClass = "block text-red-600 text-xs mt-1";

    return (
        <div>
            <label htmlFor={id} className={labelClass}>
                {label}
            </label>
            <input
                id={id}
                className={inputClass}
                {...props}
            />
            {error && (
                <small className={errorClass}>
                    {error}
                </small>
            )}
        </div>
    );
}