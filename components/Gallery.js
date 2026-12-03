"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { gallery } from "@/lib/data";
import Image from "./Image";

gsap.registerPlugin(Flip);

export default function Gallery() {
  const [items, setItems] = useState(gallery);
  const [selected, setSelected] = useState(null);
  const root = useRef(null);
  const flipState = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      targets: root.current.querySelectorAll(".gallery-grid > button"),
      duration: 0.85,
      ease: "power3.inOut",
      absolute: true,
    });
    flipState.current = null;
  }, [items]);

  useEffect(() => {
    const section = root.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval;
    const stop = () => window.clearInterval(interval);
    const start = () => {
      stop();
      if (motion.matches || selected !== null || section.matches(":hover") || section.contains(document.activeElement)) return;
      interval = window.setInterval(() => {
        flipState.current = Flip.getState(section.querySelectorAll(".gallery-grid > button"));
        setItems((current) => [...current.slice(1), current[0]]);
      }, 4200);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    }, { threshold: 0.2 });
    const visibility = () => document.hidden ? stop() : start();
    const focusOut = (event) => {
      if (!section.contains(event.relatedTarget)) start();
    };
    observer.observe(section);
    section.addEventListener("mouseenter", stop);
    section.addEventListener("mouseleave", start);
    section.addEventListener("focusin", stop);
    section.addEventListener("focusout", focusOut);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      stop();
      observer.disconnect();
      section.removeEventListener("mouseenter", stop);
      section.removeEventListener("mouseleave", start);
      section.removeEventListener("focusin", stop);
      section.removeEventListener("focusout", focusOut);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (selected === null && dialog.open) dialog.close();
  }, [selected]);

  return (
    <section ref={root} className="gallery-section">
      <div className="section-head"><h2>Feel the space.</h2><p>Natural materials, open air and room to be exactly where you are.</p></div>
      <div className="gallery-grid">
        {items.map((image, index) => (
          <button key={image.src} onClick={() => setSelected(index)} aria-label={`Open image: ${image.alt}`}>
            <Image src={image.src} alt={image.alt} sizes="(max-width: 600px) 50vw, 33vw" />
            <span>View</span>
          </button>
        ))}
      </div>
      <dialog ref={dialogRef} className="lightbox" onCancel={() => setSelected(null)} onClick={(event) => { if (event.target === dialogRef.current) setSelected(null); }}>
        <button ref={closeRef} className="lightbox__close" onClick={() => setSelected(null)} aria-label="Close image">Close</button>
        {selected !== null && <div className="lightbox__image"><Image src={items[selected].src} alt={items[selected].alt} sizes="90vw" /></div>}
        <div className="lightbox__controls">
          <button onClick={() => setSelected((selected - 1 + items.length) % items.length)} aria-label="Previous image">Previous</button>
          <span>{selected === null ? "" : `${selected + 1} / ${items.length}`}</span>
          <button onClick={() => setSelected((selected + 1) % items.length)} aria-label="Next image">Next</button>
        </div>
      </dialog>
    </section>
  );
}
