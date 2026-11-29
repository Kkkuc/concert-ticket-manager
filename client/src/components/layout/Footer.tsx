import { useTranslation } from "react-i18next";

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-white border-t border-[#ddd] py-4 text-center text-xs text-[#666]">
            {t("footer.copyright", { year: new Date().getFullYear() })}
        </footer>
    );
}