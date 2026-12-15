import { useState } from "react";

export interface EventArtistAvatarProps {
    imageUrl?: string | null;
    name: string;
}

const ARTIST_PLACEHOLDER = "/artist-thumbnail-placeholder.jpg";

export function EventArtistAvatar({ imageUrl, name }: EventArtistAvatarProps) {
    const [hasError, setHasError] = useState(false);

    const wrapperClass =
        "w-36 h-36 aspect-square rounded-[3px] bg-[#eee] overflow-hidden shrink-0";
    const imgClass =
        "w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-105";

    const src = imageUrl && !hasError ? imageUrl : ARTIST_PLACEHOLDER;

    return (
        <div className={wrapperClass}>
            <img
                src={src}
                alt={name}
                onError={() => {
                    if (!hasError) setHasError(true);
                }}
                className={imgClass}
            />
        </div>
    );
}