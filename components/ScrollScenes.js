"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollScenes({ children }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-mask]").forEach((element) => {
        gsap.fromTo(element, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: element, start: "top 82%", once: true } });
      });
      gsap.utils.toArray("[data-enter]").forEach((element) => {
        const direction = element.dataset.enter;
        gsap.from(element, { opacity: 0, x: direction === "left" ? -26 : direction === "right" ? 26 : 0, y: direction === "up" ? 24 : 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
      gsap.utils.toArray("[data-stagger]").forEach((list) => {
        gsap.from(list.children, { opacity: 0, x: 20, duration: 0.55, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: list, start: "top 82%", once: true } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => mm.revert();
  }, { scope: root });
  return <div ref={root} className="page">{children}</div>;
}
