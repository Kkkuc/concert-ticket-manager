import { NotFoundCard } from "../components/not-found/NotFoundCard.tsx";
import { NotFoundContent } from "../components/not-found/NotFoundContent.tsx";
import { ActionLink } from "../components/not-found/ActionLink.tsx";

export default function NotFound() {
    return (
        <NotFoundCard>
            <NotFoundContent
                code="404"
                title="Page Not Found"
                description="Strona, której szukasz, nie istnieje lub została przeniesiona."
            />
            <ActionLink to="/" text="Wróć na stronę główną" />
        </NotFoundCard>
    );
}