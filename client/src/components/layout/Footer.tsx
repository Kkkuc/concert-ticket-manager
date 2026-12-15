import { useTranslation } from "react-i18next";

export default function Footer() {
    const { t } = useTranslation();

    const footerClass =
        "bg-white border-t border-[#ddd] py-4 text-center text-xs text-[#666]";

    return (
        <footer className={footerClass}>
            {t("footer.copyright", { year: new Date().getFullYear() })}
        </footer>
    );
}