"use client";

import { useEffect, useState } from "react";
import { Icon } from "./ui";

export default function Hero({ hero, services }) {
  const { slides } = hero;
  const [selected, setSelected] = useState(null);
  const index = selected ?? 0;
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);

  const slide = slides[index];
  const path = `/assets/images/${slide.image}`;
  const count = slides.length;

  function step(direction) {
    setSelected((index + direction + count) % count);
  }

  return (
    <section className="hero" aria-label={hero.label}>
      <div className="stage">
        <picture>
          <source media="(max-width: 760px)" srcSet={`${path}-sm.webp`} type="image/webp" />
          <source srcSet={`${path}.webp`} type="image/webp" />
          <img src={`${path}.jpg`} alt={slide.alt} fetchPriority="high" width="1440" height="720" />
        </picture>
      </div>
      <div className="wrap hero-inner">
        <div className="copy">
          <p className="label"><Icon name="shield-check" /> {hero.label}</p>
          <div className={selected !== null ? "changing" : ""} aria-live="polite" aria-atomic="true">
            <div className="slide" key={slide.image}>
              <h1>{slide.title[0]} <br />{slide.title[1]}<span>{slide.punctuation ?? "."}</span></h1>
              <p>{slide.description}</p>
            </div>
          </div>
          <div className="actions">
            <a className="button" href="#teklif">{hero.quote} <Icon name="arrow-up-right" /></a>
            <a className="more" href="#hizmetlerimiz">{services} <Icon name="arrow-down" /></a>
          </div>
        </div>
        {interactive && count > 1 && (
          <div className="controls">
            <button type="button" className="circle" aria-label={hero.previous} onClick={() => step(-1)}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" className="circle" aria-label={hero.next} onClick={() => step(1)}>
              <Icon name="arrow-right" />
            </button>
            <span className="counter" aria-hidden="true">
              <b>{String(index + 1).padStart(2, "0")}</b>
              <span className="track" style={{ "--segment": `${100 / count}%`, "--offset": `${100 * index}%` }} />
              {String(count).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
