"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { readers, themes, methods, pages, projects } from "./content";

const index = [
  ...Object.entries(pages).map(([k, p]) => [p[0], "/" + k + "/", p[2], "Page"]),
  ...methods.map((m) => [m.title, "/work/#" + m.id, m.detail, "Our work"]),
  ...themes.map((m, i) => [
    m.title,
    "/focus/#topic-" + i,
    m.text + " SDG " + m.sdg,
    "Focus area",
  ]),
  ...readers.map((m) => [
    m.title,
    "/knowledge/?read=" + m.id,
    m.lead + " " + themes[m.topic].short + " " + m.points.flat().join(" "),
    "Sample · " + m.type,
  ]),
  ...projects.map((m, i) => [
    m.title,
    "/projects/?project=" + i,
    m.summary,
    "Project concept",
  ]),
  [
    "Trustees and governance",
    "/about/#trustees",
    "Registration CAC 10048294 leadership board chairman",
    "About EDEN",
  ],
  ["Mission and vision", "/about/#mission", "Values history ERA", "About EDEN"],
  [
    "Financial partnerships",
    "/partner/?interest=funding",
    "Sponsorship grants fund",
    "Get involved",
  ],
];
export default function SearchDialog({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const terms = q.toLowerCase().trim().split(/\s+/);
  const results = q.trim()
    ? index.filter((row) => {
        const text = row.join(" ").toLowerCase();
        return terms.every((term) => text.includes(term));
      })
    : index.filter((_, i) => [0, 2, 3, 4, 7].includes(i));
  return (
    <Dialog.Root open onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content className="modal">
          <Dialog.Title>Search EDEN</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search the site for topics and pages
          </Dialog.Description>
          <Dialog.Close className="icon closer" aria-label="Close">
            <X />
          </Dialog.Close>
          <div className="find">
            <Search />
            <input
              maxLength={120}
              placeholder="Search topics, projects and resources"
              aria-label="Search topics, projects and resources"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <p className="meta" aria-live="polite">
            {q.trim() ? results.length + " results" : "Quick links"}
          </p>
          {results.length === 0 ? (
            <p>Try “climate”, “policy” or “volunteer”.</p>
          ) : (
            results.map(([label, url, , type]) => (
              <Dialog.Close asChild key={url}>
                <a className="result" href={url}>
                  {label}
                  <small>{type}</small>
                </a>
              </Dialog.Close>
            ))
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
