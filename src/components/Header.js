"use client";

import { useEffect, useState } from "react";
import { siteName } from "@/library/content";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#top" className="header__logo" onClick={close} aria-label={`${siteName} home`}>
          <span className="header__logo-mark" aria-hidden="true">K</span>
          <span className="header__logo-text">
            KMR <span>Associates</span>
          </span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="header__toggle-bar" aria-hidden="true" />
          <span className="header__toggle-bar" aria-hidden="true" />
          <span className="header__toggle-bar" aria-hidden="true" />
        </button>

        <nav id="site-nav" className={`header__nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--primary header__cta" onClick={close}>
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
}
