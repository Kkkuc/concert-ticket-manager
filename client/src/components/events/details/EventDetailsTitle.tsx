export interface EventDetailsTitleProps {
    title: string;
}

const titleClass = "text-2xl sm:text-3xl font-bold text-[#222] text-center mb-6";

export function EventDetailsTitle({ title }: EventDetailsTitleProps) {
    return <h1 className={titleClass}>{title}</h1>;
}