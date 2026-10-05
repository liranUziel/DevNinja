interface SectionHeadingProps {
    kicker: string;
    title: string;
    italic: string;
    as?: 'h1' | 'h2';
}

export function SectionHeading({ kicker, title, italic, as = 'h2' }: SectionHeadingProps) {
    const Heading = as;
    const size = as === 'h1' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-4xl'
    return (
        <div>
            <div className="font-mono text-xs mb-2 text-subtle">
            {kicker}
            </div>
            <Heading
            className={`font-display ${size} font-bold tracking-tight`}
            style={{ textWrap: 'balance' }}
            >
            {title}{' '}
            <span className="font-serif italic font-normal">
                {italic}
            </span>
            </Heading>
        </div>
    )
}