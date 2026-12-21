"use client";

import { useState, useEffect } from "react";
import { Search, Download, Printer } from "lucide-react";
import { readers, themes, projects, name } from "./content";
import { Cards, Photo } from "./shared";

function Reading({ item }: { item: (typeof readers)[number] }) {
  return (
    <article className="narrow reading">
      <a className="uline" href="/knowledge/">
        All resources
      </a>
      <div className="meta">
        Sample · {item.type} · {themes[item.topic].short}
      </div>
      <h2>{item.title}</h2>
      <p className="intro">{item.lead}</p>
      {item.points.map(([title, text]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
      <aside>
        Illustrative reading for the website preview. This is not a published
        EDEN research finding or policy position.
      </aside>
      <div className="actions">
        <button className="btn green" onClick={() => window.print()}>
          <Printer size={19} />
          Print or save as PDF
        </button>
        <a
          className="btn borderbtn"
          download={item.id + ".txt"}
          href={
            "data:text/plain;charset=utf-8," +
            encodeURIComponent(
              [
                name,
                "WEBSITE SAMPLE • Unpublished",
                item.title,
                item.lead,
                ...item.points.flat(),
              ].join("\n\n"),
            )
          }
        >
          <Download size={18} />
          Download text
        </a>
      </div>
    </article>
  );
}
export function Directory({ isProjects = false }: { isProjects?: boolean }) {
  const [topic, setTopic] = useState(""),
    [type, setType] = useState(""),
    [query, setQuery] = useState(""),
    [open, setOpen] = useState(""),
    [sort, setSort] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setTopic(params.get("topic") || "");
    setType(params.get("type") || "");
    setOpen(params.get(isProjects ? "project" : "read") || "");
  }, [isProjects]);
  const item = readers.find((m) => m.id === open);
  if (item && !isProjects) return <Reading item={item} />;
  const terms = query.trim().toLowerCase().split(/\s+/);
  const match = (item: { topic: number; title: string }) => {
    if (topic && String(item.topic) !== topic) return false;
    const text = (JSON.stringify(item) + themes[item.topic].short).toLowerCase();
    return terms.every((word) => text.includes(word));
  };
  const rows = readers.filter((m) => match(m) && (!type || m.type === type)),
    subset = projects.filter(match);
  if (sort) {
    rows.sort((a, b) => a.title.localeCompare(b.title));
    subset.sort((a, b) => a.title.localeCompare(b.title));
  }
  const n = isProjects ? subset.length : rows.length;
  return (
    <div>
      {!isProjects && (
        <aside>
          Preview collection · These short readings illustrate the types of
          resources EDEN can publish.
        </aside>
      )}
      <div className="filters">
        <div className="find">
          <Search size={20} />
          <input
            maxLength={120}
            aria-label="Search collection"
            placeholder={isProjects ? "Search concepts" : "Search resources"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          value={topic}
          aria-label="Filter by topic"
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="">All topics</option>
          {themes.map((m, i) => (
            <option value={i} key={i}>
              {m.short}
            </option>
          ))}
        </select>
        {!isProjects && (
          <select
            value={type}
            aria-label="Filter by type"
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All types</option>
            {["Research", "Education", "Policy"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        )}
        <select
          aria-label="Sort results"
          value={sort ? "az" : ""}
          onChange={(e) => setSort(!!e.target.value)}
        >
          <option value="">Featured</option>
          <option value="az">Title A–Z</option>
        </select>
      </div>
      <div className="sectiontop">
        <p role="status">
          {n} {isProjects ? "concept" : "resource"}
          {n === 1 ? "" : "s"}
          {!n ? " found. Try another search." : ""}
        </p>
        <button
          className="uline"
          onClick={() => {
            setTopic("");
            setType("");
            setQuery("");
            setSort(false);
            setOpen("");
            history.replaceState(null, "", location.pathname);
          }}
        >
          Reset filters
        </button>
      </div>
      {isProjects ? (
        <div className="projectlist">
          {subset.map((m) => {
            const id = String(projects.indexOf(m));
            return (
              <section
                className="paired"
                key={id}
                ref={(el) => {
                  if (
                    el &&
                    id === open &&
                    !query &&
                    !topic &&
                    location.search.includes("project=")
                  )
                    el.scrollIntoView({ block: "nearest" });
                }}
              >
                <div className="crop">
                  <Photo photo={m.photo} />
                </div>
                <div>
                  <div className="meta">
                    Concept · SDG {themes[m.topic].sdg}
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <button
                    className="uline"
                    aria-expanded={open === id}
                    onClick={() => setOpen(open === id ? "" : id)}
                  >
                    {open === id ? "Hide details" : "View concept"}
                  </button>
                  {open === id && (
                    <div className="steps">
                      <h4>Proposed steps</h4>
                      <ol>
                        {m.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      <h4>What to measure</h4>
                      <p>{m.metric}</p>
                      <a href={"/partner/?project=" + id} className="uline">
                        Discuss this idea
                      </a>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <Cards rows={rows} />
      )}
    </div>
  );
}
