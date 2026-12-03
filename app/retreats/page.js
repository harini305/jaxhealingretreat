import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Image from "@/components/Image";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";

export const metadata = { title: "Retreats & Healing", description: "Kundalini activation, one-day and five-day healing retreats, virtual ceremonies and facilitator training at JAX in Uluwatu, Bali." };

const programmes = [
  { id: "kundalini", title: "Kundalini activation", format: "Group, private or virtual · Two hours", text: "A trauma-informed ceremony combining Kundalini energy work, bodywork and breathwork. Your facilitator creates room for expression, release and gentle grounding, meeting you at the pace your system asks for.", image: "/images/jax-11.webp", alt: "A facilitator guiding a Kundalini activation ceremony" },
  { id: "one-day", title: "Expansive one-day retreat", format: "In person · 9 AM to 6 PM", text: "Three energy transmissions, contrast therapy, nourishing meals, time in nature and a cacao and fire release ceremony. A full arc of activation, restoration and integration in one intentional day.", image: "/images/jax-43.webp", alt: "A circle of guests taking part in a JAX day retreat" },
  { id: "five-day", title: "Five-day healing retreat", format: "In person · Five immersive days", text: "Kundalini activation, ceremonial breathwork, yoga, bodywork and traditional Balinese purification, balanced with farm-to-table meals, spa rituals, massage and time to integrate.", image: "/images/jax-38.webp", alt: "Guests in a supported healing session during a JAX retreat" },
  { id: "training", title: "Virtual facilitator training", format: "Online · Seven months", text: "For practising energy workers with at least twelve months of active client experience. Six months of weekly live ceremonies and self-paced study lead into four live initiation weekends with Rebecca Jax.", image: "/images/jax-31.webp", alt: "Rebecca Jax, founder of JAX Healing Retreat", price: "$2,222 or two payments of $1,111" },
];

export default function RetreatsPage() {
  return (
    <ScrollScenes>
      <PageIntro title="Come home to your own energy." text="Immersive experiences for release, reconnection and meaningful transformation—held with care in Bali or online." action="Find your next step" href="/contact" />
      <section className="programmes">
        {programmes.map((item, index) => (
          <article className="programme" id={item.id} key={item.id}>
            <div className="programme__image" data-mask><Image src={item.image} alt={item.alt} sizes="(max-width: 800px) 100vw, 48vw" /></div>
            <div className="programme__copy"><h2>{item.title}</h2><p className="programme__format">{item.format}</p><p>{item.text}</p>{item.price && <p className="programme__price">{item.price}</p>}<Link href={`/contact?interest=${item.id}`} className="text-link" prefetch={false}>Ask about this experience</Link></div>
          </article>
        ))}
      </section>
      <section className="retreat-note section--clay"><div><h2>Your safety comes first.</h2><p>JAX energy work is deep and is not suitable for everyone. It is not recommended during pregnancy, for anyone under eighteen, or for people with certain cardiovascular, neurological, psychiatric or medical conditions.</p></div><div><p>Before booking, tell the team about any health conditions, medication, recent surgery or emotional-health history so they can guide you honestly. Retreat participation also asks for two prior in-person or virtual healing sessions.</p><Link href="/contact" className="text-link" prefetch={false}>Talk through what is right for you</Link></div></section>
      <FinalCta title="Your next chapter can begin gently." text="Tell us where you are and what you are drawn to. We will help you find the right JAX experience." image="/images/jax-12.webp" />
    </ScrollScenes>
  );
}
