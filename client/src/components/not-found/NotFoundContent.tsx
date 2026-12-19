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
    const codeClass = "text-5xl font-bold text-[#333] mb-2";
    const titleClass = "text-xl font-bold mb-2";
    const descriptionClass = "text-sm text-[#666] mb-6";

    return (
        <>
            <p className={codeClass}>{code}</p>
            <h1 className={titleClass}>{title}</h1>
            <p className={descriptionClass}>{description}</p>
        </>
    );
}