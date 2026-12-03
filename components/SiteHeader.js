"use client";

import Link from "next/link";
import NextImage from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/data";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const home = pathname === "/";

  useEffect(() => {
    history.scrollRestoration = "manual";
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    panelRef.current?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const links = [...panelRef.current.querySelectorAll("a")];
        const first = links[0];
        const last = links.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          buttonRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === buttonRef.current) {
          event.preventDefault();
          first?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          buttonRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`site-header ${home && !scrolled ? "site-header--over" : ""} ${hidden ? "site-header--hidden" : ""}`}>
        <Link className="brand" href="/" prefetch={false} aria-label="JAX Healing Retreat home">
          <NextImage src="/images/jax-logo.png" alt="" width="48" height="48" priority />
          <span>JAX <small>Healing Retreat</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <Link key={item.href} href={item.href} prefetch={false} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <Link className="header-cta" href="/contact" prefetch={false}>Enquire</Link>
        <button ref={buttonRef} className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
      </header>
      <div ref={panelRef} id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile navigation" onClick={() => setOpen(false)}>
          <Link href="/" prefetch={false}>Home</Link>
          {nav.map((item) => <Link key={item.href} href={item.href} prefetch={false}>{item.label}</Link>)}
          <Link href="/contact" prefetch={false}>Contact</Link>
        </nav>
        <p>Bingin, Uluwatu, Bali</p>
      </div>
    </>
  );
}
