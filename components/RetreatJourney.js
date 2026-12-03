"use client";

import { useState } from "react";
import { journey } from "@/lib/data";
import Image from "./Image";

export default function RetreatJourney() {
  const [active, setActive] = useState(0);

  return (
    <section className="journey">
      <div className="journey__intro">
        <h2>A whole retreat.<br />Beautifully held.</h2>
        <p>Every part of JAX is designed around what happens before, during and after the deep work.</p>
      </div>
      <div className="journey__grid">
        <div className="journey__sticky">
          <div className="journey__frame">
            {journey.map((item, index) => <div data-journey-frame className="journey__image" key={item.image} style={{ opacity: index === active ? 1 : 0 }}><Image src={item.image} alt="" sizes="(max-width: 899px) 100vw, 50vw" /></div>)}
          </div>
        </div>
        <div className="journey__chapters">
          {journey.map((item, index) => (
            <article data-journey-chapter className={index === active ? "is-current" : ""} key={item.title} tabIndex={0} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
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
