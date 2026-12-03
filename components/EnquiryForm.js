"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/data";

export default function EnquiryForm() {
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name")?.trim();
    const message = data.get("message")?.trim();
    if (!name || !message) {
      setError("Please add your name and a short message before continuing.");
      return;
    }
    setError("");
    const text = [
      `Hello JAX, my name is ${name}.`,
      `I am interested in: ${data.get("interest")}.`,
      data.get("dates") ? `Preferred dates: ${data.get("dates")}.` : "",
      data.get("guests") ? `Group size: ${data.get("guests")}.` : "",
      message,
      data.get("email") ? `My email is ${data.get("email")}.` : "",
    ].filter(Boolean).join("\n\n");
    window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="field field--full"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required placeholder="How should we address you?" /></div>
      <div className="field field--full"><label htmlFor="email">Email address <span>Optional</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" /></div>
      <div className="field field--full"><label htmlFor="interest">I am interested in</label><select id="interest" name="interest" defaultValue="Hosting a retreat"><option>Hosting a retreat</option><option>Five-day healing retreat</option><option>One-day retreat</option><option>Kundalini activation</option><option>Facilitator training</option><option>A private stay</option></select></div>
      <div className="field"><label htmlFor="dates">Preferred dates <span>Optional</span></label><input id="dates" name="dates" placeholder="Month or date range" /></div>
      <div className="field"><label htmlFor="guests">Group size <span>Optional</span></label><input id="guests" name="guests" type="number" min="1" max="100" placeholder="Number of guests" /></div>
      <div className="field field--full"><label htmlFor="message">Tell us what you are imagining</label><textarea id="message" name="message" required rows="5" placeholder="A little about your retreat, your group, or the support you need." /></div>
      <p className="form-note field--full">Continue to WhatsApp to review and send your message. Nothing is submitted or stored on this website.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button--dark field--full" type="submit">Prepare WhatsApp enquiry</button>
    </form>
  );
}
