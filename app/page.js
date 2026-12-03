import Link from "next/link";
import Hero from "@/components/Hero";
import Image from "@/components/Image";
import OfferingIndex from "@/components/OfferingIndex";
import RetreatJourney from "@/components/RetreatJourney";
import Gallery from "@/components/Gallery";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";
import { reviews } from "@/lib/data";

export default function Home() {
  return (
    <ScrollScenes>
      <Hero />
      <section className="intro-editorial">
        <div className="intro-editorial__copy">
          <h2>A sanctuary for the work that changes us.</h2>
          <p className="lead">More than a venue, JAX is a dedicated partner in creating impactful, life-changing experiences.</p>
          <p>In the heart of Uluwatu, intentional design and comprehensive support come together for holistic practitioners, yoga teachers and anyone ready for a deeper connection with themselves.</p>
          <Link href="/about" prefetch={false} className="text-link">The story behind JAX</Link>
        </div>
        <div className="intro-editorial__media" data-mask>
          <div className="intro-editorial__tile"><Image src="/images/jax-01.webp" alt="Guests sitting together in a guided meditation at JAX" sizes="(max-width: 700px) 50vw, 29vw" /></div>
          <div className="intro-editorial__tile"><Image src="/images/jax-38.webp" alt="Gentle hands-on support during a healing session" sizes="(max-width: 700px) 50vw, 29vw" /></div>
          <div className="intro-editorial__tile"><Image src="/images/jax-23.webp" alt="A private riverstone bathtub surrounded by warm timber" sizes="(max-width: 700px) 50vw, 29vw" /></div>
          <div className="intro-editorial__tile"><Image src="/images/jax-26.webp" alt="A JAX chef presenting a colourful plate of fresh food" sizes="(max-width: 700px) 50vw, 29vw" /></div>
        </div>
      </section>
      <OfferingIndex />
      <RetreatJourney />
      <Gallery />
      <section className="reviews section--clay">
        <div className="section-head"><h2>What stays with you.</h2><p>Words shared by guests and retreat hosts who have spent time at JAX.</p></div>
        <div className="reviews__grid" data-stagger>
          {reviews.map((review) => <figure key={review.name}><blockquote>“{review.quote}”</blockquote><figcaption><strong>{review.name}</strong><span>{review.detail}</span></figcaption></figure>)}
        </div>
      </section>
      <FinalCta />
    </ScrollScenes>
  );
}
