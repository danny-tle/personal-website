"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

const links = [
  { key: "home", href: "/", label: "home" },
  { key: "about", href: "/about", label: "about" },
  { key: "resume", href: "/MyResume.pdf", label: "resume", external: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const activeKey = links.find((l) => !l.external && l.href === pathname)?.key;
  const [hovered, setHovered] = useState<string | undefined>();
  const [pill, setPill] = useState({ y: 0, w: 0, h: 0, visible: false });
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // The black highlight sits on the current page and glides to whatever is hovered.
  const target = hovered ?? activeKey;

  const measure = useCallback(() => {
    const el = target ? refs.current[target] : null;
    if (!el) {
      setPill((p) => ({ ...p, visible: false }));
      return;
    }
    setPill({ y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, visible: true });
  }, [target]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <nav aria-label="Primary">
      <ul className="nav__list" onMouseLeave={() => setHovered(undefined)}>
        <span
          className="nav__pill"
          aria-hidden="true"
          style={{
            width: pill.w,
            height: pill.h,
            transform: `translateY(${pill.y}px)`,
            opacity: pill.visible ? 1 : 0,
          }}
        />
        {links.map((l) => {
          const lit = target === l.key;
          const props = {
            ref: (el: HTMLAnchorElement | null) => {
              refs.current[l.key] = el;
            },
            className: `nav__link ${l.external ? "nav__link--quiet" : ""} ${lit ? "is-lit" : ""}`,
            onMouseEnter: () => setHovered(l.key),
            onFocus: () => setHovered(l.key),
            onBlur: () => setHovered(undefined),
          };
          return (
            <li key={l.key}>
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer" {...props}>
                  {l.label}
                  <span className="nav__arrow" aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link href={l.href} aria-current={activeKey === l.key ? "page" : undefined} {...props}>
                  {l.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
