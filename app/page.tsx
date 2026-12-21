import { Sun, Earth } from "lucide-react";
import { methods, themes, readers, name, projects } from "./content";
import { Cards, Involve } from "./shared";
import { Hero, Focus } from "./highlights";
import { pageMetadata, organisation } from "./seo";

export const metadata = pageMetadata(
  "/",
  name,
  "EDEN is a Nigerian think tank working on sustainable energy, climate action and a just transition across Africa through research, education and policy advocacy.",
);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organisation).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <section className="methods" aria-label="What we do">
        <div className="wrap">
          {methods.map((m) => (
            <a key={m.id} href={"/work/#" + m.id}>
              <img alt="" src={"/assets/" + m.icon + ".svg"} />
              <div>
                <h3>{m.title}</h3>
                <p>{m.line}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="light">
        <div className="wrap pad">
          <div className="sectiontop">
            <div>
              <div className="eyebrow">Knowledge Hub</div>
              <h2>Research and insights</h2>
            </div>
            <a className="btn borderbtn" href="/knowledge/">
              View all resources
            </a>
          </div>
          <Cards rows={readers.slice(0, 3)} />
        </div>
      </section>
      <Focus />
      <section className="light">
        <div className="wrap split pad">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2>{name}</h2>
            <p>
              Our work began in 2024 as Energy Reboot Africa. Today, from our
              base in Ibadan, we study how people can access reliable energy,
              protect their environment and share the benefits of a changing
              economy.
            </p>
            <a className="uline" href="/about/">
              Discover our story
            </a>
          </div>
          <div>
            {[
              [
                <Sun key="sun" />,
                7,
                "Affordable and Clean Energy",
                "Reliable power that households and businesses can afford.",
              ],
              [
                <Earth key="earth" />,
                13,
                "Climate Action",
                "Lower emissions and stronger communities in a changing climate.",
              ],
            ].map(([icon, n, title, body]) => (
              <a
                className="goal"
                key={String(n)}
                href={"/focus/#topic-" + (n === 7 ? 0 : 1)}
              >
                {icon}
                <div>
                  <strong>SDG {n}</strong>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap pad split">
        <div>
          <div className="eyebrow">Community projects</div>
          <h2>Ideas for local action</h2>
          <p>
            Each project idea starts with a question that residents can help
            answer. Explore these illustrative concepts and the outcomes a pilot
            could measure.
          </p>
          <a href="/projects/" className="uline">
            Explore all concepts
          </a>
        </div>
        <div>
          {projects.map((m, i) => (
            <a
              className="concept"
              href={"/projects/?project=" + i}
              key={m.title}
            >
              <span>{m.title}</span>
              <small>SDG {themes[m.topic].sdg}</small>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap pad involveband">
        <div className="eyebrow">Get involved</div>
        <h2>Work with EDEN</h2>
        <Involve />
      </section>
      <section className="updates">
        <div className="wrap sectiontop">
          <div>
            <div className="eyebrow">News and events</div>
            <h3>EDEN registered in Nigeria on 3 December 2026</h3>
          </div>
          <a href="/news/" className="btn ghost">
            Read the news
          </a>
        </div>
      </section>
    </>
  );
}
