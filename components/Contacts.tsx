const items = [
  { key: "M", label: "dannyle4.contact@gmail.com", href: "mailto:dannyle4.contact@gmail.com" },
  { key: "G", label: "github/danny-tle", href: "https://github.com/danny-tle" },
  { key: "L", label: "linkedin/dannyle4", href: "https://www.linkedin.com/in/dannyle4/" },
  { key: "R", label: "resume.pdf", href: "/MyResume.pdf" },
];

/** Contact list with single-letter keys, used on the hero and in the footer. */
export default function Contacts() {
  return (
    <ul className="contacts">
      {items.map((c) => (
        <li key={c.key}>
          <span className="contacts__key" aria-hidden="true">{c.key}</span>
          <a
            href={c.href}
            className="link"
            {...(c.href.startsWith("http") || c.href.endsWith(".pdf")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {c.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
