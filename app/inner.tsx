import { methods, pages, themes, vision, mission, values, name } from "./content";
import { Involve, Photo } from "./shared";
import { Interest } from "./interest";
import { Directory } from "./directory";

function About() {
  return (
    <>
      <section className="split">
        <div>
          <h2>From ERA to EDEN</h2>
          <p>
            Energy Reboot Africa (ERA) began in 2024 with an interest in clean
            energy, including the role nuclear power could play in a low-carbon
            future.
          </p>
          <p>
            In 2026, the initiative became EDEN to reflect a broader question.
            How can African societies expand affordable energy access while
            reducing emissions, protecting ecosystems and sharing the benefits
            fairly?
          </p>
          <p>
            On 3 December 2026, Nigeria’s Corporate Affairs Commission
            registered EDEN Initiative for Sustainable Development as an
            incorporated trustee body under number 10048294.
          </p>
        </div>
        <div className="editorial">
          <img
            src="/assets/city.webp"
            alt="Illustrative view of an urban neighbourhood at sunset"
          />
        </div>
      </section>
      <section id="mission" className="pair">
        {[
          ["Our vision", vision],
          ["Our mission", mission],
        ].map(([title, text]) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <section className="narrow">
        <h2>Our values</h2>
        {values.map(([v, d]) => (
          <details key={v}>
            <summary>{v}</summary>
            <p>{d}</p>
          </details>
        ))}
      </section>
      <section id="trustees">
        <h2>Trustees and governance</h2>
        <p>
          EDEN is a non-profit, non-political organisation based in Ibadan. Our
          trustees oversee its purpose, resources and accountability. Research
          findings must remain independent of donor and commercial interests.
        </p>
        <div className="cards">
          {[
            ["Chairman", "Joshua Olusegun Okegbola"],
            ["Secretary", "Joshua Kayode Olabiyi"],
            ["Trustee", "Tolani Iyanuoluwa Oyeniyi"],
          ].map(([r, n]) => (
            <div key={r}>
              <div className="meta">{r}</div>
              <h3>{n}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Work() {
  return (
    <>
      {methods.map((m, i) => (
        <section id={m.id} className="split" key={m.id}>
          <div className={"editorial " + (i % 2 ? "switch" : "")}>
            <Photo photo={m.photo} />
          </div>
          <div>
            <img
              className="methodicon"
              src={"/assets/" + m.icon + ".svg"}
              alt=""
            />
            <h2>{m.title}</h2>
            <p>{m.detail}</p>
            <blockquote>{m.question}</blockquote>
            <a className="uline" href={m.to}>
              {m.action}
            </a>
          </div>
        </section>
      ))}
    </>
  );
}
function FocusAreas() {
  return (
    <>
      {themes.map((m, i) => (
        <section className="paired" id={"topic-" + i} key={m.short}>
          <div>
            <div className="eyebrow">SDG {m.sdg}</div>
            <h2>{m.title}</h2>
          </div>
          <div>
            <p>{m.text}</p>
            <a className="uline" href={"/knowledge/?topic=" + i}>
              Related resources
            </a>
          </div>
        </section>
      ))}
    </>
  );
}
function News() {
  return (
    <div className="narrow">
      <div className="eyebrow">3 December 2026 · Ibadan</div>
      <h2>EDEN receives its certificate of incorporation</h2>
      <p>
        Nigeria’s Corporate Affairs Commission has registered EDEN Initiative
        for Sustainable Development as an incorporated trustee body. The
        registration number is 10048294.
      </p>
      <p>
        The milestone follows the transition from Energy Reboot Africa. EDEN
        will focus on independent research, public education and policy advocacy
        on clean energy access and climate action.
      </p>
      <a className="uline" href="/about/">
        Read the full story of EDEN
      </a>
      <h3>Upcoming events</h3>
      <p>There are no confirmed events to display.</p>
      <a className="uline" href="/newsletter/">
        Explore newsletter options
      </a>
    </div>
  );
}
export function Inner({ slug }: { slug: string }) {
  const page = pages[slug];
  const views: Record<string, React.ReactNode> = {
    about: <About />,
    work: <Work />,
    focus: <FocusAreas />,
    knowledge: <Directory />,
    projects: <Directory isProjects />,
    news: <News />,
    involved: (
      <>
        <Involve />
        <section className="paired">
          <div>
            <img
              className="campaign"
              alt={name}
              src="/assets/EDEN_Primary_Vegetation.svg"
            />
          </div>
          <div>
            <h2>Financial partnerships</h2>
            <p>
              Consider a research grant, sponsor a learning resource or help
              cover the costs of an independent community consultation. EDEN
              retains control of its research methods and conclusions.
            </p>
            <a className="uline" href="/partner/?interest=funding">
              Explore financial partnership
            </a>
          </div>
        </section>
        <section className="paired">
          <h2>Research collaboration</h2>
          <div>
            <p>
              Have a research question, a dataset or a study you would like to
              develop with us? Outline your idea and the contribution you have
              in mind.
            </p>
            <a href="/partner/?interest=research" className="uline">
              Plan a collaboration
            </a>
          </div>
        </section>
      </>
    ),
    privacy: (
      <div className="narrow">
        <h2>Your information</h2>
        <p>
          Form entries remain in the open page until you leave or reset it. You
          can download a draft to your device. No account, subscription,
          donation or application is created. Use fictional details when
          testing.
        </p>
        <h3>Photography and identity</h3>
        <p>
          The imagery is AI-generated for illustration. The people shown do not
          represent identified members of EDEN, partners or project
          participants. Wordmarks, colours and line icons come from EDEN’s 2026
          identity package.
        </p>
      </div>
    ),
  };
  return (
    <>
      <div className="banner">
        <div className="wrap">
          <div className="eyebrow">
            {page[0] === page[1] ? "EDEN Initiative" : page[0]}
          </div>
          <h1>{page[1]}</h1>
          <p>{page[2]}</p>
        </div>
      </div>
      <div className="wrap inner pad">
        {views[slug] || <Interest kind={slug} />}
      </div>
    </>
  );
}
