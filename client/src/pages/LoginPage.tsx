export default function LoginPage() {
    const inputClass =
        "box-border w-full p-[9px] border border-[#aaa] rounded-[3px] focus:outline-none focus:border-[#333]";
    // Gdy pole ma błąd, użyj: "box-border w-full p-[9px] border-2 border-red-600 rounded-[3px]"

    return (
        <>
            <h2 className="mt-0 mb-3 text-[20px] font-bold">Logowanie</h2>

            <form noValidate>
                <label htmlFor="login-email" className="block mt-3 mb-[5px]">
                    E-mail
                </label>
                <input
                    id="login-email"
                    name="email"
                    type="email"
                    className={inputClass}
                />

                <label htmlFor="login-password" className="block mt-3 mb-[5px]">
                    Hasło
                </label>
                <input
                    id="login-password"
                    name="password"
                    type="password"
                    className={inputClass}
                />

                {/* Przykład wyglądu błędu walidacji z Twojego CSS:
                <small className="block text-red-600 text-[12px] mt-1">
                    Nieprawidłowe hasło
                </small>
                */}

                <button
                    type="submit"
                    className="w-full mt-[18px] p-[10px] border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222]"
                >
                    Zaloguj się
                </button>
            </form>
        </>
    );
}