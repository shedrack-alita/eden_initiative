"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";
import { themes } from "./content";

const stories = [
  {
    img: "solar",
    tag: "Environment, climate & energy",
    lines: [
      "Advancing clean energy.",
      "Shaping climate action.",
      "Building a sustainable future.",
    ],
    desc: "EDEN is a Nigerian think tank advancing a just energy transition across Africa through research, education and policy advocacy.",
    links: [
      ["Explore our work", "/work/"],
      ["Partner with us", "/partner/"],
    ],
  },
  {
    img: "team",
    tag: "Research & education",
    lines: ["Better questions.", "Clearer evidence.", "Informed decisions."],
    desc: "Explore the questions behind electricity access, climate pledges and the costs of a changing energy system.",
    links: [
      ["Visit Knowledge Hub", "/knowledge/"],
      ["Our focus areas", "/focus/"],
    ],
  },
  {
    img: "people",
    tag: "Community action",
    lines: ["Local knowledge.", "Shared decisions.", "A fairer transition."],
    desc: "Discover how residents can help shape energy projects, from identifying local needs to deciding what progress looks like.",
    links: [
      ["Explore projects", "/projects/"],
      ["Volunteer", "/volunteer/"],
    ],
  },
];
export function Hero() {
  const [index, change] = useState(0),
    story = stories[index];
  return (
    <section
      className="hero"
      aria-label="EDEN highlights"
      aria-roledescription="carousel"
    >
      <img
        key={story.img}
        className={"back " + story.img}
        src={"/assets/" + story.img + ".webp"}
        srcSet={
          story.img === "solar"
            ? "/optimized/solar-1200.webp 1200w, /optimized/solar-2022.webp 2022w"
            : undefined
        }
        sizes={story.img === "solar" ? "100vw" : undefined}
        width={story.img === "solar" ? 2022 : 764}
        height={story.img === "solar" ? 778 : 508}
        alt=""
        fetchPriority="high"
      />
      <div className="overlay" />
      <div className="wrap story">
        <div aria-live="polite" aria-atomic="true">
          <div className="eyebrow">{story.tag}</div>
          <h1>
            {story.lines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p>{story.desc}</p>
          <div className="actions">
            {story.links.map(([title, url], i) => (
              <a
                className={"btn " + (i ? "ghost" : "gold")}
                key={url}
                href={url}
              >
                {title}
              </a>
            ))}
          </div>
        </div>
        <div className="slider">
          <div className="markers">
            {stories.map((s, i) => (
              <button
                key={s.tag}
                onClick={() => change(i)}
                aria-label={"Show " + s.tag}
                aria-pressed={i === index}
              />
            ))}
          </div>
          <div className="flex gap-3">
            {[-1, 1].map((n) => (
              <button
                className="round"
                key={n}
                aria-label={n < 0 ? "Previous slide" : "Next slide"}
                onClick={() =>
                  change((index + n + stories.length) % stories.length)
                }
              >
                {n < 0 ? <ChevronLeft /> : <ChevronRight />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Focus() {
  const [current, set] = useState(0);
  return (
    <section className="wrap split pad">
      <div className="editorial">
        <img
          src="/assets/forest.webp"
          alt="Illustrative aerial view of a river winding through a forest"
          loading="lazy"
        />
      </div>
      <div>
        <div className="eyebrow">Our focus areas</div>
        <h2>Energy and climate in Africa</h2>
        {themes.map((t, i) => (
          <div key={t.short} className="accordion">
            <button
              aria-expanded={current === i}
              onClick={() => set(current === i ? -1 : i)}
            >
              {t.short}
              {current === i ? <Minus /> : <Plus />}
            </button>
            {current === i && (
              <div>
                <p>{t.text}</p>
                <a className="uline" href={"/knowledge/?topic=" + i}>
                  Explore this topic
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
