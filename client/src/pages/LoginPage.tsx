export default function LoginPage() {
    const inputClass =
        "box-border w-full p-2.25 border border-[#aaa] rounded-[3px] focus:outline-none focus:border-[#333]";

    return (
        <>
            <h2 className="mt-0 mb-3 text-xl font-bold">Logowanie</h2>

            <form noValidate>
                <label htmlFor="login-email" className="block mt-3 mb-1.25">
                    E-mail
                </label>
                <input
                    id="login-email"
                    name="email"
                    type="email"
                    className={inputClass}
                />

                <label htmlFor="login-password" className="block mt-3 mb-1.25">
                    Hasło
                </label>
                <input
                    id="login-password"
                    name="password"
                    type="password"
                    className={inputClass}
                />

                <button
                    type="submit"
                    className="w-full mt-4.5 p-2.5 border-0 bg-[#333] text-white cursor-pointer hover:bg-[#222]"
                >
                    Zaloguj się
                </button>
            </form>
        </>
    );
}