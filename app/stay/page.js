import PageIntro from "@/components/PageIntro";
import RoomTabs from "@/components/RoomTabs";
import Image from "@/components/Image";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";

export const metadata = { title: "Stay", description: "Six wabi-sabi inspired ensuite bedrooms at JAX Healing Retreat, sleeping up to twelve guests in Bingin, Uluwatu." };

const amenities = [
  { title: "Rest deeply", text: "Convertible super-king beds, natural linen, rain showers and quiet, air-conditioned rooms.", image: "/images/jax-02.webp" },
  { title: "Restore together", text: "Pool, tanning deck, Finnish sauna, eight-degree ice bath and waterfall showers.", image: "/images/jax-26.webp" },
  { title: "Eat beautifully", text: "Three daily farm-to-table meals, fresh juices, herbal teas and Balinese flavours.", image: "/images/jax-29.webp" },
  { title: "Find your own corner", text: "A roof deck, communal lounge, outdoor seating and spaces for private reflection.", image: "/images/jax-15.webp" },
];

export default function StayPage() {
  return (
    <ScrollScenes>
      <PageIntro title="A softer place to land." text="Wabi-sabi-inspired rooms, grounding natural materials and everything a retreat group needs to feel at home." action="Ask about your stay" />
      <RoomTabs />
      <section className="amenities section--tint"><div className="section-head"><h2>Made for the whole journey.</h2><p>Comfort is not separate from the work. It is what allows you to settle into it.</p></div><div className="amenities__grid">{amenities.map((item) => <article key={item.title}><div data-mask><Image src={item.image} alt={item.title} sizes="(max-width: 600px) 50vw, 25vw" /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      <FinalCta title="Let your stay become part of the healing." text="Six bedrooms, twelve overnight guests and a team ready to shape the details around you." image="/images/jax-14.webp" />
    </ScrollScenes>
  );
}
