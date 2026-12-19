export interface EventFilterSelectProps {
    value: string;
    options: { value: string; label: string }[];
    placeholder?: string;
    onChange: (value: string) => void;
}

const selectClass =
    "box-border w-full p-2.5 bg-white border border-[#aaa] rounded-[3px] text-sm text-[#222] focus:border-[#333] focus:outline-none";

export function EventFilterSelect({ value, options, placeholder, onChange }: EventFilterSelectProps) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
}