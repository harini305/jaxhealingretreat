"use client";

import Link from "next/link";
import { useState } from "react";
import { offerings } from "@/lib/data";
import Image from "./Image";

export default function OfferingIndex() {
  const [active, setActive] = useState(0);
  return (
    <section className="offerings section--dark">
      <div className="offerings__heading">
        <h2>Choose your way<br />into the work.</h2>
        <p>From a single ceremony to a fully held week, each JAX experience combines depth with genuine care.</p>
      </div>
      <div className="offerings__layout">
        <div className="offerings__visual">
          {offerings.map((item, index) => <div className="offerings__image" key={item.image} style={{ opacity: active === index ? 1 : 0 }}><Image src={item.image} alt="" sizes="(max-width: 800px) 100vw, 42vw" /></div>)}
        </div>
        <div className="offerings__list">
          {offerings.map((item, index) => (
            <Link href={item.href} prefetch={false} key={item.title} className={active === index ? "is-active" : ""} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <span><strong>{item.title}</strong><small>{item.text}</small></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 6l6 6-6 6" /></svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
