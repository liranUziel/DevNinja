/**
 * @fileoverview What `whoami` prints in Terminal Mode: my picture in ASCII with
 * my role under it, and my details next to it.
 */
import portrait from '../assets/terminal-image.txt?raw';

/** The rows next to the picture. A row with an `href` is a link. */
const DETAILS = [
  { label: 'Location', text: 'Israel' },
  {
    label: 'Email',
    text: 'liran.uzi.l@gmail.com',
    href: 'mailto:liran.uzi.l@gmail.com',
  },
];

/** The `whoami` card: the picture and my role, a line, then my details. */
export function WhoAmI() {
  return (
    <div className="flex flex-col gap-6 py-2 whitespace-normal sm:flex-row">
      <figure className="shrink-0">
        <pre
          role="img"
          aria-label="Liran Uziel, drawn in ASCII"
          className="text-[5px] leading-[1.2] sm:text-[7px]"
        >
          {portrait}
        </pre>
        <figcaption className="mt-3 font-semibold">
          Full-Stack Developer
        </figcaption>
      </figure>

      <div className="border-current/30 sm:border-l sm:pl-6">
        <p className="font-semibold">Liran Uziel</p>
        <p aria-hidden="true">───────────</p>
        <dl className="mt-2 space-y-1">
          {DETAILS.map((row) => (
            <div key={row.label} className="flex gap-4">
              <dt className="w-20 shrink-0 opacity-70">{row.label}</dt>
              <dd>
                {row.href ? (
                  <a href={row.href} className="underline">
                    {row.text}
                  </a>
                ) : (
                  row.text
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
