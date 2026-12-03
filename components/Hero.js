"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "./Image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const frames = [
  { src: "/images/jax-14.webp", alt: "The tropical outdoor lounge at JAX Healing Retreat", position: "center" },
  { src: "/images/jax-04.webp", alt: "The light-filled, fully equipped JAX yoga shala", position: "center" },
  { src: "/images/jax-23.webp", alt: "A vibrant farm-to-table retreat meal prepared at JAX", position: "center" },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.from("[data-hero-line] > span", { yPercent: 110, duration: 1, stagger: 0.12 })
        .from("[data-hero-copy]", { opacity: 0, y: 18, duration: 0.7 }, "-=0.55")
        .from("[data-hero-actions]", { opacity: 0, y: 14, duration: 0.65 }, "-=0.45");
      gsap.to("[data-hero-media]", { yPercent: 5, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      const slides = gsap.utils.toArray("[data-hero-frame]");
      let active = 0;
      const advance = () => {
        if (document.hidden) return;
        const next = (active + 1) % slides.length;
        gsap.to(slides[next], { opacity: 1, duration: 1.6, ease: "sine.inOut" });
        gsap.to(slides[active], { opacity: 0, duration: 1.6, ease: "sine.inOut" });
        active = next;
      };
      const interval = window.setInterval(advance, 6500);
      slides.forEach((slide, index) => {
        gsap.to(slide.querySelector(".hero__zoom"), { scale: 1.035, duration: 10 + index, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
      return () => window.clearInterval(interval);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__media" data-hero-media>
        {frames.map((frame, index) => (
          <div className="hero__frame" data-hero-frame key={frame.src} style={{ opacity: index === 0 ? 1 : 0 }}>
            <div className="hero__zoom"><Image src={frame.src} alt={index === 0 ? frame.alt : ""} priority={index === 0} sizes="100vw" /></div>
          </div>
        ))}
      </div>
      <div className="hero__veil" />
      <div className="hero__content">
        <h1 id="hero-title">
          <span data-hero-line><span>Your home</span></span>
          <span data-hero-line><span>of healing.</span></span>
        </h1>
        <p data-hero-copy>A trauma-informed sanctuary in Uluwatu, Bali, created for deep healing, meaningful connection and retreats that stay with you.</p>
        <div className="hero__actions" data-hero-actions>
          <Link className="button button--light" href="/retreats" prefetch={false}>Explore retreats</Link>
          <Link className="button button--outline-light" href="/host" prefetch={false}>Host at JAX</Link>
        </div>
      </div>
      <div className="hero__place">Bingin, Uluwatu, Bali</div>
    </section>
  );
}
