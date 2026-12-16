"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

export default function SiteHeader() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

  // The big name lives in the home hero; the small name in the header
  // fades in once you scroll past it (and is always shown on other pages).
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showName = pathname !== "/" || pastHero;

  return (
    <header className={`site-header ${showName ? "show-name" : ""}`}>
      <Link href="/" className="mark" aria-label="Danny Le, home">
        <span className="mark__squares" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="mark__name">Danny Le</span>
      </Link>
      <Navbar />
    </header>
  );
}
