export default function RegisterPage() {
    const inputClass =
        "box-border w-full p-2.25 border border-[#aaa] rounded-[3px] focus:outline-none focus:border-[#333]";

    return (
        <>
            <h2 className="mt-0 mb-3 text-xl font-bold">Rejestracja</h2>

            <form noValidate>
                <label htmlFor="first-name" className="block mt-3 mb-1.25">
                    Imię
                </label>
                <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    className={inputClass}
                />

                <label htmlFor="last-name" className="block mt-3 mb-1.25">
                    Nazwisko
                </label>
                <input
                    id="last-name"
                    name="lastName"
                    type="text"
                    className={inputClass}
                />

                <label htmlFor="register-email" className="block mt-3 mb-1.25">
                    E-mail
                </label>
                <input
                    id="register-email"
                    name="email"
                    type="email"
                    className={inputClass}
                />

                <label htmlFor="phone" className="block mt-3 mb-1.25">
                    Telefon (opcjonalnie)
                </label>
                <input
                    id="phone"
                    name="phoneNumber"
                    type="tel"
                    className={inputClass}
                />

                <label htmlFor="register-password" className="block mt-3 mb-1.25">
                    Hasło
                </label>
                <input
                    id="register-password"
                    name="password"
                    type="password"
                    className={inputClass}
                />

                <label htmlFor="confirm-password" className="block mt-3 mb-1.25">
                    Powtórz hasło
                </label>
                <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    className={inputClass}
                />

                <button
                    type="submit"
                    className="w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222]"
                >
                    Załóż konto
                </button>
            </form>
        </>
    );
}