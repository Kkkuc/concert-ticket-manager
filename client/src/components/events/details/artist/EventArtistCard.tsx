import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { EventArtist } from "../../../../types/event-details.types.ts";
import { EventArtistAvatar } from "./EventArtistAvatar.tsx";

export interface EventArtistCardProps {
    artist: EventArtist;
}

export function EventArtistCard({ artist }: EventArtistCardProps) {
    const { t } = useTranslation();

    const cardClass =
        "w-40 shrink-0 snap-start group flex flex-col items-center text-center";
    const nameClass =
        "text-sm font-bold text-[#222] mt-3 leading-snug line-clamp-2 group-hover:underline";
    const genreClass = "text-xs text-[#666] mt-0.5 line-clamp-1";
    const headlinerClass =
        "mt-2 px-2 py-0.5 bg-[#222] text-white rounded-[3px] text-[10px] font-bold uppercase tracking-wide";

    return (
        <Link to={`/artists/${artist.artistId}`} className={cardClass}>
            <EventArtistAvatar imageUrl={artist.imageUrl} name={artist.name} />

            <p className={nameClass}>{artist.name}</p>
            {artist.genre && <p className={genreClass}>{artist.genre}</p>}

            {artist.isHeadliner && (
                <span className={headlinerClass}>{t("events.details.headliner")}</span>
            )}
        </Link>
    );
}