"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "./site";

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="brand-orbit" aria-hidden="true" />
      helion
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <header className="site-header glass">
      <a href="#top" aria-label="Helion home" onClick={() => setOpen(false)}>
        <Wordmark />
      </a>
      <button
        className="menu-toggle"
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="primary-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav
        id="primary-navigation"
        className={open ? "site-nav is-open" : "site-nav"}
        aria-label="Main navigation"
      >
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="button gradient-button"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk
        </a>
      </nav>
    </header>
  );
}
