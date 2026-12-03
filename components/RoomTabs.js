"use client";

import { useRef, useState } from "react";
import { rooms } from "@/lib/data";
import Image from "./Image";

export default function RoomTabs() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const select = (index) => {
    setActive(index);
    tabsRef.current[index]?.focus();
  };
  const onKeyDown = (event, index) => {
    if (event.key === "ArrowRight") select((index + 1) % rooms.length);
    if (event.key === "ArrowLeft") select((index - 1 + rooms.length) % rooms.length);
    if (event.key === "Home") select(0);
    if (event.key === "End") select(rooms.length - 1);
  };

  return (
    <section className="room-explorer">
      <div className="room-explorer__tabs" role="tablist" aria-label="Bedroom types">
        {rooms.map((room, index) => <button key={room.name} ref={(node) => { tabsRef.current[index] = node; }} role="tab" id={`room-tab-${index}`} aria-selected={active === index} aria-controls={`room-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => onKeyDown(event, index)}>{room.name}</button>)}
      </div>
      <div className="room-explorer__panel" role="tabpanel" id={`room-panel-${active}`} aria-labelledby={`room-tab-${active}`} key={rooms[active].name}>
        <div className="room-explorer__image"><Image src={rooms[active].image} alt={rooms[active].alt} sizes="(max-width: 800px) 100vw, 58vw" priority /></div>
        <div className="room-explorer__copy">
          <h2>{rooms[active].name}</h2>
          <p>{rooms[active].description}</p>
          <ul>{rooms[active].facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          <span>All rooms include an ensuite, complimentary infused teas, high-speed Wi-Fi, a hairdryer, in-room safe and air conditioning.</span>
        </div>
      </div>
    </section>
  );
}
