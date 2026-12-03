"use client";

import { useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/data";
import Image from "./Image";

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (selected === null && dialog.open) dialog.close();
  }, [selected]);

  return (
    <section className="gallery-section">
      <div className="section-head"><h2>Feel the space.</h2><p>Natural materials, open air and room to be exactly where you are.</p></div>
      <div className="gallery-grid">
        {gallery.map((image, index) => (
          <button key={image.src} onClick={() => setSelected(index)} aria-label={`Open image: ${image.alt}`}>
            <Image src={image.src} alt={image.alt} sizes="(max-width: 600px) 50vw, 33vw" />
            <span>View</span>
          </button>
        ))}
      </div>
      <dialog ref={dialogRef} className="lightbox" onCancel={() => setSelected(null)} onClick={(event) => { if (event.target === dialogRef.current) setSelected(null); }}>
        <button ref={closeRef} className="lightbox__close" onClick={() => setSelected(null)} aria-label="Close image">Close</button>
        {selected !== null && <div className="lightbox__image"><Image src={gallery[selected].src} alt={gallery[selected].alt} sizes="90vw" /></div>}
        <div className="lightbox__controls">
          <button onClick={() => setSelected((selected - 1 + gallery.length) % gallery.length)} aria-label="Previous image">Previous</button>
          <span>{selected === null ? "" : `${selected + 1} / ${gallery.length}`}</span>
          <button onClick={() => setSelected((selected + 1) % gallery.length)} aria-label="Next image">Next</button>
        </div>
      </dialog>
    </section>
  );
}
