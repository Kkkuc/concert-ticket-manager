export interface EventVenueCardBodyProps {
    name: string;
    address: string;
    city: string;
}

const bodyClass = "p-4";
const nameClass = "text-sm font-bold text-[#222] group-hover:underline";
const addressClass = "text-xs text-[#555] mt-1";

export function EventVenueCardDescription({ name, address, city }: EventVenueCardBodyProps) {
    return (
        <div className={bodyClass}>
            <p className={nameClass}>{name}</p>
            <p className={addressClass}>
                {address}, {city}
            </p>
        </div>
    );
}