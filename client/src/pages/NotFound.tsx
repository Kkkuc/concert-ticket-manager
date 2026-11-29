import { NotFoundCard } from "../components/not-found/NotFoundCard.tsx";
import { NotFoundContent } from "../components/not-found/NotFoundContent.tsx";
import { ActionLink } from "../components/not-found/ActionLink.tsx";
import { useTranslation } from "react-i18next";

export default function NotFound() {
    const { t } = useTranslation();

    return (
        <NotFoundCard>
            <NotFoundContent
                code="404"
                title={t("notFound.title")}
                description={t("notFound.description")}
            />
            <ActionLink to="/" text={t("notFound.backHome")} />
        </NotFoundCard>
    );
}