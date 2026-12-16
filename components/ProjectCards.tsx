"use client";

import React, { useRef, useState } from "react";
import RevealSection from "@/components/RevealSection";

export type Project = { title: string; tech: string; desc: string; award?: string; featured?: boolean; href?: string };

/** A project card that tilts in 3D toward the cursor. */
function Card({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null);
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
  };

  const onLeave = () => {
    setHovering(false);
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  const card = (
    <article
      ref={ref}
      className={`pcard ${p.featured ? "pcard--dark" : ""} ${hovering ? "is-hovering" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="pcard__top">
        <div>
          <h3 className="pcard__title">
            {p.title}
            {p.href && <span className="pcard__ext" aria-hidden="true"> ↗</span>}
          </h3>
          {p.award && <p className="pcard__award">{p.award}</p>}
        </div>
        <span className="pcard__square" aria-hidden="true" />
      </div>
      <p className="pcard__desc">{p.desc}</p>
      <p className="pcard__tech">{p.tech}</p>
    </article>
  );

  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className="pcard-link" aria-label={`${p.title} (opens in a new tab)`}>
      {card}
    </a>
  ) : (
    card
  );
}

export default function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <ul className="cards">
      {projects.map((p, i) => (
        <li key={p.title} className={`pcard-wrap ${p.featured ? "is-featured" : ""}`}>
          <RevealSection card delay={(i % 2) * 120}>
            <Card p={p} />
          </RevealSection>
        </li>
      ))}
    </ul>
  );
}
