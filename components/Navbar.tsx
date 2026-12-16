"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const links = [
  { key: "experience", href: "/#experience", label: "Experience" },
  { key: "projects", href: "/#projects", label: "Projects" },
  { key: "about", href: "/#about", label: "About" },
  { key: "resume", href: "/MyResume.pdf", label: "Resume", external: true },
];

/**
 * A small "Menu" pill that slides open sideways to reveal the links.
 * The two lines of the icon cross into an X while it's open.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const ref = useRef<HTMLElement>(null);

  // At the top of a wide screen the links sit open as plain text.
  // Once you scroll they fold up into the Menu pill.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 761px)");
    const update = () => setAtTop(wide.matches && window.scrollY < 60);
    update();
    window.addEventListener("scroll", update, { passive: true });
    wide.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      wide.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => setOpen(false), [atTop]);

  const renderLink = (l: (typeof links)[number], i: number, visible: boolean, extra: React.CSSProperties) => {
    const current = !l.external && l.href === pathname;
    const props = {
      className: `menu__link ${current ? "is-current" : ""}`,
      style: extra,
      tabIndex: visible ? 0 : -1,
      onClick: () => setOpen(false),
    };
    return l.external ? (
      <a href={l.href} target="_blank" rel="noopener noreferrer" {...props}>
        {l.label} <span className="menu__ext" aria-hidden="true">↗</span>
      </a>
    ) : (
      <Link href={l.href} aria-current={current ? "page" : undefined} {...props}>
        {l.label}
      </Link>
    );
  };

  // close on route change, Escape, or a click anywhere else
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <nav ref={ref} className={`menu-wrap ${atTop ? "is-top" : ""}`} aria-label="Primary">
      <ul className="stack" aria-hidden={!atTop}>
        {links.map((l, i) => (
          <li key={l.key}>{renderLink(l, i, atTop, { "--i": i } as React.CSSProperties)}</li>
        ))}
      </ul>

      <div className={`menu ${open ? "is-open" : ""}`}>
        <div className="menu__links-wrap" id="site-menu">
          <ul className="menu__links">
            {links.map((l, i) => (
              <li key={l.key}>
                {renderLink(l, i, open, { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" })}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="menu__toggle"
          aria-expanded={open}
          tabIndex={atTop ? -1 : 0}
          aria-hidden={atTop}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu__label">
            <span>Menu</span>
            <span aria-hidden="true">Close</span>
          </span>
          <span className="menu__icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
    </nav>
  );
}
