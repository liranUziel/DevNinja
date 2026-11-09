interface KeyTakeawaysProps { items: string[]; }

export function KeyTakeaways({ items }: KeyTakeawaysProps){
    return (
        <section className="p-6 sm:p-8 rounded-xl border my-10 bg-surface border-line shadow-xs">
        <h3 className="font-mono text-xs font-semibold mb-4 text-accent">
            KEY ARCHITECTURAL TAKEAWAYS
        </h3>
        <ul className="space-y-2.5 text-sm sm:text-base leading-relaxed list-disc pl-5">
            {items.map((item, i) => (
            <li
                key={i}
                className="text-muted"
            >
                {item}
            </li>
            ))}
        </ul>
        </section>
    );
}