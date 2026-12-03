import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Image from "@/components/Image";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";

export const metadata = { title: "Host a Retreat", description: "Bring your retreat vision to JAX in Uluwatu. Six ensuite bedrooms, an equipped shala, private chefs and complete hosting support." };

const facilities = [
  ["Six ensuite bedrooms", "Sleep up to twelve across two King rooms, three Queen rooms and one bunk room, with flexible super-king or single bed arrangements."],
  ["A fully equipped shala", "Air conditioning, eighteen mats, surround sound, projector, kitchenette, bolsters, blocks, blankets, a gong and a complete sound healing kit."],
  ["Spa and integration", "A Finnish eucalyptus sauna, eight-degree ice bath, waterfall showers, pool, tanning deck, massage tables and therapists on request."],
  ["Spaces to gather", "Indoor and outdoor dining, a communal lounge, roof deck, fire pit for cacao and release ceremonies, and quiet corners around the property."],
  ["Farm-to-table food", "Three meals a day from full-time Balinese chefs, all dietary needs covered, with fresh juices, herbal teas and optional barista coffee."],
  ["Support behind the scenes", "Airport transfers, rooming, daily schedules, local excursions, therapists, housekeeping and a management team available throughout the stay."],
];

export default function HostPage() {
  return (
    <ScrollScenes>
      <PageIntro title="You lead. We hold everything else." text="A beautiful, fully supported space for the retreat you have in mind—and the people you bring together." action="Plan your hosted retreat" />
      <section className="host-story">
        <div className="host-story__image" data-mask><Image src="/images/jax-04.webp" alt="The bright and fully equipped JAX yoga shala" sizes="(max-width: 800px) 100vw, 55vw" /></div>
        <div className="host-story__copy" data-enter="up"><h2>Your vision,<br />already in place.</h2><p className="lead">You arrive to a property prepared for the week you have planned.</p><p>The shala is ready. The chefs know your group’s dietary needs. The rooms are prepared, transfers are organised and the beach is a few minutes down the road for the afternoons you leave open.</p><p>Our team looks after the whole stay around you, so your energy goes into your people rather than the logistics.</p><Link className="text-link" href="/stay" prefetch={false}>Explore the accommodation</Link></div>
      </section>
      <section className="facilities section--dark">
        <div className="section-head"><h2>Everything your retreat needs.</h2><p>Built for deep unwinding, restful rejuvenation and the practical rhythm of a group experience.</p></div>
        <div className="facilities__grid" data-stagger>{facilities.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="host-rooms">
        <div className="host-rooms__copy"><h2>Space to rest.<br />Room to process.</h2><p>Six softly lit bedrooms are filled with natural wood and stone. King rooms have private balcony bathtubs, while communal nooks, the pool and fire pit offer places to be together—or apart.</p><p>Retreat hire is tailored to your dates, duration and requirements. Contact us for a custom quote.</p><Link className="button button--dark" href="/contact" prefetch={false}>Request a custom quote</Link></div>
        <div className="host-rooms__mosaic"><div data-mask><Image src="/images/jax-16.webp" alt="Natural timber and linen in a JAX bedroom" sizes="40vw" /></div><div data-mask><Image src="/images/jax-22.webp" alt="A private balcony riverstone bath" sizes="25vw" /></div></div>
      </section>
      <Faq />
      <FinalCta title="Host your vision." text="Bring your people. We will hold the week, from the first transfer to the final closing circle." image="/images/jax-39.webp" />
    </ScrollScenes>
  );
}
