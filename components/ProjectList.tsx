"use client";

import { useState } from "react";

export type Project = { title: string; tech: string; desc: string; award?: string };

/** Project rows that open smoothly to show the description. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="list">
      {projects.map((p, i) => {
        const isOpen = open === i;
        const id = `project-${i}`;
        return (
          <li key={p.title} className={`item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="item__row"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="item__top">
                <span className="item__title">{p.title}</span>
                <span className="toggle-icon" aria-hidden="true" />
              </span>
              {p.award && <span className="item__award">{p.award}</span>}
              <span className="item__meta" style={{ display: "block" }}>{p.tech}</span>
            </button>
            <div className="item__panel" id={id}>
              <div>
                <p className="item__desc">{p.desc}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
