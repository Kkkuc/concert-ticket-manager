interface PaginationProps {
    page: number;
    totalPages: number;
    totalCount: number;
    pageSize: number;
    onPageChange: (page: number) => void;
}

export function Pagination({
                               page,
                               totalPages,
                               totalCount,
                               pageSize,
                               onPageChange,
                           }: PaginationProps) {
    if (totalPages <= 1) return null;

    const from = (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, totalCount);

    const getPages = (): (number | "...")[] => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        const pages: (number | "...")[] = [1];
        if (page > 3) pages.push("...");

        const start = Math.max(2, page - 1);
        const end = Math.min(totalPages - 1, page + 1);
        for (let i = start; i <= end; i++) pages.push(i);

        if (page < totalPages - 2) pages.push("...");
        pages.push(totalPages);
        return pages;
    };

    return (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-4">
            <p className="text-sm text-gray-600">
                Wyświetlono <span className="font-medium">{from}–{to}</span> z{" "}
                <span className="font-medium">{totalCount}</span> wydarzeń
            </p>

            <nav className="flex items-center gap-1" aria-label="Paginacja">
                <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                    className="px-3 py-1.5 text-sm rounded-md border disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                    Poprzednia
                </button>

                {getPages().map((item, idx) =>
                    item === "..." ? (
                        <span key={`dots-${idx}`} className="px-2 text-gray-400">
                            ...
                        </span>
                    ) : (
                        <button
                            key={item}
                            type="button"
                            onClick={() => onPageChange(item)}
                            className={`px-3 py-1.5 text-sm rounded-md border ${
                                item === page
                                    ? "bg-black text-white border-black font-medium"
                                    : "hover:bg-gray-100"
                            }`}
                        >
                            {item}
                        </button>
                    )
                )}

                <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => onPageChange(page + 1)}
                    className="px-3 py-1.5 text-sm rounded-md border disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                    Następna
                </button>
            </nav>
        </div>
    );
}