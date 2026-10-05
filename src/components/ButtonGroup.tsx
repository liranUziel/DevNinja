interface ButtonGroupProps {
    label: string;
    options: string[];
    selected: string;
    onSelect: (option: string) => void;

}
export function ButtonGroup({ label, options, selected, onSelect }: ButtonGroupProps) {
    return (
        <div
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border bg-raised border-line"
        role="group"
        aria-label="Filter projects by category"
        >
        {(
            [
            'All',
            'Systems',
            'Creative WebGL',
            'Edge Compute',
            ] as string[]
        ).map((option) => (
            <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selected === option
                ? 'bg-selected text-ink shadow-xs font-semibold'
                : 'text-muted hover:text-ink'
            }`}
            >
            {option}
            </button>
        ))}
        </div>
    )
}
