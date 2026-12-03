import EnquiryForm from "@/components/EnquiryForm";
import Image from "@/components/Image";
import FinalCta from "@/components/FinalCta";
import ScrollScenes from "@/components/ScrollScenes";

export const metadata = { title: "Contact", description: "Plan a retreat, hosted experience or healing session at JAX Healing Retreat in Bingin, Uluwatu, Bali." };

export default function ContactPage() {
  return (
    <ScrollScenes>
      <section className="contact-layout">
        <aside className="contact-layout__panel">
          <div><h1>Let’s create something meaningful.</h1><p>Tell us what you are drawn to, who you are bringing, and how you would like the experience to feel. We will help shape the rest.</p></div>
          <div className="contact-layout__image"><Image src="/images/jax-47.webp" alt="The warm timber interior and stone floor of the JAX shala" sizes="(max-width: 800px) 100vw, 42vw" priority /></div>
          <dl><div><dt>Find us</dt><dd>Bingin, Uluwatu, Bali</dd></div><div><dt>Getting here</dt><dd>Approximately 45 minutes from Denpasar Airport</dd></div><div><dt>Replying to you</dt><dd>Your enquiry opens in WhatsApp so you can speak directly with the JAX team.</dd></div></dl>
        </aside>
        <div className="contact-layout__form"><h2>Start with a few details.</h2><EnquiryForm /></div>
      </section>
      <section className="practical section--tint"><div><h2>Good to know.</h2><p>From arrival to the final day, our team keeps the experience clear and well supported.</p></div><div className="practical__grid" data-stagger><article><h3>Airport transfers</h3><p>Available at additional cost and arranged around your group’s arrival.</p></article><article><h3>On-site care</h3><p>Management is available 7 AM–8 PM, with night security from 10 PM–6 AM.</p></article><article><h3>Everyday comforts</h3><p>High-speed Wi-Fi, parking, laundry, daily housekeeping and evening turndown.</p></article><article><h3>Tailored support</h3><p>Excursions, bodywork, massage, acupuncture and Balinese ceremonies can be arranged.</p></article></div></section>
      <FinalCta title="Your retreat begins with a conversation." text="Share the first details and we will help you find the clearest next step." image="/images/jax-23.webp" />
    </ScrollScenes>
  );
}
