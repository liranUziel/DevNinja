interface PostBodyProps { paragraphs: string[]; }

export function PostBody({ paragraphs }: PostBodyProps)
{
    return (
        <div className="space-y-6">
            {paragraphs.map((para, idx) => {
                const isChapterHeading = para.startsWith('CHAPTER ');
                if (isChapterHeading) {
                const splitIdx = para.indexOf(' — ');
                const headingPart =
                    splitIdx !== -1 ? para.slice(0, splitIdx) : '';
                const bodyPart =
                    splitIdx !== -1 ? para.slice(splitIdx + 3) : para;

                return (
                    <div key={idx} className="pt-4 space-y-2">
                    {headingPart && (
                        <h2 className="font-mono text-xs font-semibold tracking-wider opacity-80">
                        {headingPart}
                        </h2>
                    )}
                    <p className="text-base leading-[1.8] text-muted">
                        {bodyPart}
                    </p>
                    </div>
                );
                }

                return (
                <p
                    key={idx}
                    className="text-base leading-[1.8] text-muted"
                >
                    {para}
                </p>
                );
            })}
        </div>
    );
};