"use client";

import { useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/data";
import Image from "./Image";

const rows = [gallery.slice(0, 3), gallery.slice(3)];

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
      <div className="gallery-rows">
        {rows.map((row, rowIndex) => (
          <div className="gallery-row" key={rowIndex}>
            <div className={`gallery-row__track ${rowIndex === 1 ? "gallery-row__track--reverse" : ""}`}>
              {[false, true].map((duplicate) => (
                <div className="gallery-row__group" key={duplicate} aria-hidden={duplicate || undefined}>
                  {row.map((image) => {
                    const index = gallery.findIndex((item) => item.src === image.src);
                    return (
                      <button key={image.src} tabIndex={duplicate ? -1 : 0} onClick={() => setSelected(index)} aria-label={duplicate ? undefined : `Open image: ${image.alt}`}>
                        <Image src={image.src} alt={duplicate ? "" : image.alt} sizes="(max-width: 600px) 72vw, 32vw" />
                        <span>View</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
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
