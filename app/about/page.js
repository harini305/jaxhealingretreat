import PageIntro from "@/components/PageIntro";
import Image from "@/components/Image";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";

export const metadata = { title: "Our Story", description: "The story of JAX Healing Retreat and its founder Rebecca Jax, born from personal loss and a lifelong mission of healing and service." };

export default function AboutPage() {
  return (
    <ScrollScenes>
      <PageIntro title="A sanctuary born from love." text="Rebecca Jax created JAX from her own journey through grief, healing and a profound call to be of service." action="Meet us at JAX" />
      <section className="story-layout">
        <div className="story-layout__copy"><h2>From Rebecca Jax</h2><p className="lead">“My biggest passion in this life is to be of service and give the gift of healing to others.”</p><p>That passion became a saving grace following the suicide of her brother in 2018. Through grief, Rebecca began a deep exploration of mind, body and soul healing that would become JAX.</p><p>JAX is a tribute to her brother and to every soul who did not stay to live out their life. It stands as a place where pain can be met with care, and where healing can become purpose.</p><p>Today, Rebecca is an integrative somatic trauma therapist and Kundalini energy practitioner. Her work brings together nervous-system science, somatic therapy, energy transmission and ceremonial facilitation.</p></div>
        <div className="story-layout__photos"><div data-mask><Image src="/images/jax-31.webp" alt="Rebecca Jax seated in the tropical grounds of the retreat" sizes="(max-width: 800px) 100vw, 50vw" /></div><div data-mask><Image src="/images/jax-37.webp" alt="The JAX mark engraved into natural stone" sizes="(max-width: 800px) 100vw, 50vw" /></div></div>
      </section>
      <section className="manifesto section--dark"><h2>When we heal,<br />life changes.</h2><div><p>We reconnect with ourselves, our purpose and one another. That change moves outward—through families, communities and the people we go on to support.</p><p>Sound, frequency, breath and movement sit at the heart of JAX. Every training, immersion and retreat is designed to make these tools deeply felt, personally integrated and available to carry home.</p></div></section>
      <section className="values"><div className="values__image" data-mask><Image src="/images/jax-12.webp" alt="A Balinese water purification ceremony" sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="values__list" data-stagger><article><h3>Healing without bypassing</h3><p>Depth, honesty and trauma-informed care make room for real experience rather than a performance of wellness.</p></article><article><h3>Integration as essential</h3><p>Rest, grounding and practical tools help transformation take root long after the ceremony ends.</p></article><article><h3>A living community</h3><p>Guests, healers, students and facilitators grow together, creating ripples of change far beyond Uluwatu.</p></article></div></section>
      <FinalCta title="Join us on this journey." text="Come as you are. There is space here for your story, your healing and what comes next." image="/images/jax-45.webp" />
    </ScrollScenes>
  );
}
