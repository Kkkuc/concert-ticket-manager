import { useState } from "react";

export interface EventThumbnailProps {
    imageUrl?: string | null;
    alt: string;
}

const PLACEHOLDER_IMAGE = "/event-thumbnail-placeholder.jpg";

export function EventThumbnail({ imageUrl, alt }: EventThumbnailProps) {
    const [imgError, setImgError] = useState(false);

    const imageSrc = !imgError && imageUrl
        ? imageUrl
        : PLACEHOLDER_IMAGE;

    const wrapperClass =
        "w-full aspect-video bg-[#222] border border-[#ddd] rounded-[3px] overflow-hidden group-hover:border-[#333] transition-colors";
    const imageClass =
        "w-full h-full object-cover transition-transform duration-200 group-hover:scale-105";

    return (
        <div className={wrapperClass}>
            <img
                src={imageSrc}
                alt={alt}
                loading="lazy"
                onError={() => setImgError(true)}
                className={imageClass}
            />
        </div>
    );
}