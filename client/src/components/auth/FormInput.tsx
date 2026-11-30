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

    return (
        <div>
            <label htmlFor={id} className="block mt-3 mb-1.25">
                {label}
            </label>
            <input
                id={id}
                className={`box-border w-full p-2.25 rounded-[3px] focus:outline-none ${borderClass}`}
                {...props}
            />
            {error && (
                <small className="block text-red-600 text-xs mt-1">
                    {error}
                </small>
            )}
        </div>
    );
}