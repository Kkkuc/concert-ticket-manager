export interface TicketQuantityCounterProps {
    quantity: number;
    maxAvailable: number;
    disabled: boolean;
    onDecrement: () => void;
    onIncrement: () => void;
}

const counterClass = "flex items-center border border-[#aaa] rounded-[3px] overflow-hidden";
const stepButtonClass =
    "px-2.5 py-1 bg-[#eee] text-[#222] text-sm font-bold cursor-pointer hover:bg-[#e2e2e2] disabled:opacity-40 disabled:cursor-not-allowed";
const countClass = "px-3 py-1 text-sm font-bold text-[#222] bg-white";

export function TicketQuantityCounter({
                                          quantity,
                                          maxAvailable,
                                          disabled,
                                          onDecrement,
                                          onIncrement,
                                      }: TicketQuantityCounterProps) {
    return (
        <div className={counterClass}>
            <button
                type="button"
                disabled={disabled || quantity <= 0}
                onClick={onDecrement}
                className={stepButtonClass}
            >
                −
            </button>
            <span className={countClass}>{quantity}</span>
            <button
                type="button"
                disabled={disabled || quantity >= maxAvailable}
                onClick={onIncrement}
                className={stepButtonClass}
            >
                +
            </button>
        </div>
    );
}