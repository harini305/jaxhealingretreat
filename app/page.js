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
      <section className="home-intro">
        <div className="home-intro__copy" data-enter="left">
          <h2>A sanctuary for the work that changes us.</h2>
          <p className="lead">More than a venue, JAX is a dedicated partner in creating impactful, life-changing experiences.</p>
          <p>In the heart of Uluwatu, intentional design and comprehensive support come together for holistic practitioners, yoga teachers and anyone ready for a deeper connection with themselves.</p>
          <Link href="/about" prefetch={false} className="text-link">The story behind JAX</Link>
        </div>
        <div className="home-intro__images" data-mask>
          <div className="home-intro__image home-intro__image--main"><Image src="/images/jax-01.webp" alt="A facilitator holding space for a guest at JAX" sizes="(max-width: 800px) 82vw, 35vw" /></div>
          <div className="home-intro__image home-intro__image--small"><Image src="/images/jax-08.webp" alt="A peaceful meditation practice at JAX" sizes="(max-width: 800px) 44vw, 18vw" /></div>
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
