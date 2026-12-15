import { useState } from "react";

export interface EventThumbnailProps {
    imageUrl?: string | null;
    alt: string;
    fallbackUrl?: string;
}

const DEFAULT_FALLBACK = "/event-thumbnail-placeholder.jpg";

export function EventThumbnail({
                                   imageUrl,
                                   alt,
                                   fallbackUrl = DEFAULT_FALLBACK,
                               }: EventThumbnailProps) {
    const [hasError, setHasError] = useState(false);

    const wrapperClass = "w-full aspect-video bg-[#eee] overflow-hidden";
    const imgClass =
        "w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-105";

    const src = imageUrl && !hasError ? imageUrl : fallbackUrl;

    return (
        <div className={wrapperClass}>
            <img
                src={src}
                alt={alt}
                onError={() => {
                    if (!hasError) setHasError(true);
                }}
                className={imgClass}
            />
        </div>
    );
}