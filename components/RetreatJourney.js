"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journey } from "@/lib/data";
import Image from "./Image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function RetreatJourney() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const frames = gsap.utils.toArray("[data-journey-frame]");
      const chapters = gsap.utils.toArray("[data-journey-chapter]");
      const show = (index) => {
        frames.forEach((frame, frameIndex) => gsap.to(frame, { opacity: frameIndex === index ? 1 : 0, duration: 0.6, ease: "sine.inOut", overwrite: true }));
        chapters.forEach((chapter, chapterIndex) => chapter.classList.toggle("is-current", chapterIndex === index));
      };
      chapters.forEach((chapter, index) => {
        ScrollTrigger.create({ trigger: chapter, start: "top 55%", end: "bottom 45%", onEnter: () => show(index), onEnterBack: () => show(index) });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="journey">
      <div className="journey__intro">
        <h2>A whole retreat.<br />Beautifully held.</h2>
        <p>Every part of JAX is designed around what happens before, during and after the deep work.</p>
      </div>
      <div className="journey__grid">
        <div className="journey__sticky">
          <div className="journey__frame">
            {journey.map((item, index) => <div data-journey-frame className="journey__image" key={item.image} style={{ opacity: index === 0 ? 1 : 0 }}><Image src={item.image} alt="" sizes="(max-width: 899px) 100vw, 50vw" /></div>)}
          </div>
        </div>
        <div className="journey__chapters">
          {journey.map((item) => (
            <article data-journey-chapter key={item.title}>
              <div className="journey__mobile-image"><Image src={item.image} alt={item.alt} sizes="100vw" /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
