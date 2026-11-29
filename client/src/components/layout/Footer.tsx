export default function Footer() {
    return (
        <footer className="bg-white border-t border-[#ddd] py-4 text-center text-xs text-[#666]">
            &copy; {new Date().getFullYear()} System obsługi koncertów
        </footer>
    );
}