import Link from "next/link";
import Image from "./Image";

export default function FinalCta({ title = "Bring your people. We will hold the week.", text = "Tell us what you are imagining and let us shape a retreat around your group.", image = "/images/jax-06.webp" }) {
  return (
    <section className="final-cta fit-footer">
      <div className="final-cta__media"><Image src={image} alt="The long communal table at JAX, prepared for a retreat meal" sizes="100vw" /></div>
      <div className="final-cta__shade" />
      <div className="final-cta__content">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="button button--light" href="/contact" prefetch={false}>Start a conversation</Link>
      </div>
    </section>
  );
}
