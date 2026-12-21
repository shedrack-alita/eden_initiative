import { MapPin } from "lucide-react";
import { pages, name } from "./content";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <a href="/">
              <img
                loading="lazy"
                className="footlogo"
                alt={name}
                src="/assets/EDEN_White.svg"
              />
            </a>
            <p>
              Independent research, education and policy advocacy for a just
              energy transition in Africa.
            </p>
            <span className="flex gap-2 items-center">
              <MapPin size={18} /> Ibadan, Nigeria
            </span>
          </div>
          {[
            ["Explore", "about", "work", "focus", "projects"],
            ["Resources", "knowledge", "news", "newsletter", "contact"],
            ["Get involved", "involved", "volunteer", "partner", "donate"],
          ].map(([title, ...ids]) => (
            <div key={title}>
              <h3>{title}</h3>
              {ids.map((id) => (
                <a key={id} href={"/" + id + "/"}>
                  {pages[id][0]}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="legal">
          <span>© 2026 {name} · CAC 10048294</span>
          <a href="/privacy/">Privacy &amp; image credits</a>
        </div>
      </div>
    </footer>
  );
}
