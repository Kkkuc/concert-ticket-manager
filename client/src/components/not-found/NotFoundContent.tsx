export interface NotFoundContentProps {
    code?: string;
    title: string;
    description: string;
}

export function NotFoundContent({
                                    code = "404",
                                    title,
                                    description,
                                }: NotFoundContentProps) {
    return (
        <>
            <p className="text-5xl font-bold text-[#333] mb-2">{code}</p>
            <h1 className="text-xl font-bold mb-2">{title}</h1>
            <p className="text-sm text-[#666] mb-6">{description}</p>
        </>
    );
}