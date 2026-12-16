import Contacts from "@/components/Contacts";

/** Full-screen opener: a short statement in the middle, contacts bottom-left. */
export default function Hero({ lines, cueTarget }: { lines: string[]; cueTarget?: string }) {
  return (
    <section className="hero">
      <h1 className="statement">
        {lines.map((line) => (
          <span key={line} className="statement__line">
            {line}
          </span>
        ))}
      </h1>
      <Contacts />
      {cueTarget && (
        <a href={cueTarget} className="scroll-cue" aria-label="Scroll down">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10L21 1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      )}
    </section>
  );
}
