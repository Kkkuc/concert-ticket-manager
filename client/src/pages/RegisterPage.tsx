export default function RegisterPage() {
    const inputClass =
        "box-border w-full p-[9px] border border-[#aaa] rounded-[3px] focus:outline-none focus:border-[#333]";

    return (
        <>
            <h2 className="mt-0 mb-3 text-[20px] font-bold">Rejestracja</h2>

            <form noValidate>
                <label htmlFor="first-name" className="block mt-3 mb-[5px]">
                    Imię
                </label>
                <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    className={inputClass}
                />

                <label htmlFor="last-name" className="block mt-3 mb-[5px]">
                    Nazwisko
                </label>
                <input
                    id="last-name"
                    name="lastName"
                    type="text"
                    className={inputClass}
                />

                <label htmlFor="register-email" className="block mt-3 mb-[5px]">
                    E-mail
                </label>
                <input
                    id="register-email"
                    name="email"
                    type="email"
                    className={inputClass}
                />

                <label htmlFor="phone" className="block mt-3 mb-[5px]">
                    Telefon (opcjonalnie)
                </label>
                <input
                    id="phone"
                    name="phoneNumber"
                    type="tel"
                    className={inputClass}
                />

                <label htmlFor="register-password" className="block mt-3 mb-[5px]">
                    Hasło
                </label>
                <input
                    id="register-password"
                    name="password"
                    type="password"
                    className={inputClass}
                />

                <label htmlFor="confirm-password" className="block mt-3 mb-[5px]">
                    Powtórz hasło
                </label>
                <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    className={inputClass}
                />

                {/* Przykład wyglądu komunikatu sukcesu z Twojego CSS:
                <p className="text-green-700 text-[13px] mt-3">
                    Konto utworzone. Możesz się zalogować.
                </p>
                */}

                <button
                    type="submit"
                    className="w-full mt-[18px] p-[10px] border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222]"
                >
                    Załóż konto
                </button>
            </form>
        </>
    );
}