import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export function EventBackButton() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleBack = () => {
        const hasInternalHistory =
            typeof window.history.state?.idx === "number" && window.history.state.idx > 0;

        if (hasInternalHistory) {
            navigate(-1);
        } else {
            navigate("/events");
        }
    };

    const buttonClass =
        "inline-flex items-center gap-1.5 px-3 py-1.5 mb-5 bg-white border border-[#ccc] rounded-[3px] text-xs font-bold text-[#222] cursor-pointer transition-colors hover:bg-[#eee]";


    return (
        <button type="button" onClick={handleBack} className={buttonClass}>
            ← {t("events.details.backToList")}
        </button>
    );
}