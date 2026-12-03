import Link from "next/link";
import { faqs } from "@/lib/data";
import Image from "./Image";

export default function Faq({ items = faqs }) {
  return (
    <section className="faq section--tint">
      <div className="faq__panel">
        <div><h2>A few things<br />you may be wondering.</h2><p>Practical details for planning your time at JAX.</p><Link className="text-link" href="/contact" prefetch={false}>Ask something specific</Link></div>
        <div className="faq__image"><Image src="/images/jax-15.webp" alt="The shared lounge at JAX" sizes="(max-width: 800px) 100vw, 40vw" /></div>
      </div>
      <div className="faq__items">
        {items.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary><span>{item.question}</span><span className="faq__icon" aria-hidden="true" /></summary>
            <div className="faq__answer"><p>{item.answer}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
