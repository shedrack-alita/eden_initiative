"use client";
import { useEffect, useState } from "react";
import { Download, Check } from "lucide-react";
import { projects, name } from "./content";
const options: Record<string, string[]> = {
  volunteer: [
    "Research and data analysis",
    "Policy advocacy",
    "Education and training",
    "Community engagement",
    "Design and communications",
    "Fundraising",
    "Technology",
    "Programme support",
  ],
  partner: [
    "Research collaboration",
    "Financial partnership",
    "Corporate sponsorship",
    "Education and outreach",
    "Community project",
    "Institutional partnership",
  ],
  donate: [
    "Where most needed",
    "Research",
    "Education",
    "Policy advocacy",
    "Community projects",
  ],
  newsletter: [
    "Research and policy",
    "Events",
    "Volunteer opportunities",
    "Community projects",
  ],
  contact: [
    "General enquiry",
    "Media enquiry",
    "Research",
    "Volunteering",
    "Partnerships",
  ],
};
const headings: Record<string, string> = {
  volunteer: "Volunteer profile",
  partner: "Partnership enquiry",
  donate: "Contribution planner",
  newsletter: "Newsletter preferences",
  contact: "Write an enquiry",
};
const money = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
export function Interest({ kind }: { kind: string }) {
  const [ready, setReady] = useState(false);
  const donate = kind === "donate",
    news = kind === "newsletter",
    vol = kind === "volunteer",
    partner = kind === "partner";
  const [sum, setAmount] = useState("10000"),
    [monthly, setMonthly] = useState(false),
    [draft, setDraft] = useState(""),
    [area, setArea] = useState(options[kind][0]),
    [message, setMessage] = useState("");
  useEffect(() => {
    setReady(true);
    const p = new URLSearchParams(location.search),
      project = p.get("project");
    if (partner) {
      if (p.get("interest") === "funding") setArea("Financial partnership");
      if (project !== null && projects[Number(project)]) {
        setArea("Community project");
        setMessage(
          "I would like to discuss the proposed project “" +
            projects[Number(project)].title +
            "”. ",
        );
      }
    }
  }, [partner]);
  function review(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = Array.from(data.entries())
      .filter(([, v]) => String(v).trim())
      .map(([k, v]) => k + " — " + (k === "Amount" ? money(Number(v)) : v));
    setDraft(
      [
        name,
        headings[kind],
        "Preview draft only • " +
          (donate ? "No payment taken" : "Not submitted"),
        "",
        ...lines,
        ...(donate && monthly
          ? ["12-month total — " + money(Number(sum) * 12)]
          : []),
      ].join("\n"),
    );
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>("#draft")?.focus(),
    );
  }
  return (
    <div className="paired formpair">
      <div>
        <h2>{headings[kind]}</h2>
        <aside>
          Preview only.{" "}
          {donate
            ? "No payment will be taken."
            : "Use sample details. Nothing will be sent or stored by EDEN."}{" "}
          You can review and download your draft.
        </aside>
        <p>
          This site never asks for passwords, bank details or verification
          codes. Check that the address is edenisd.org before entering anything.
        </p>
        {donate && (
          <>
            <p>
              Funding does not confer influence over research findings or policy
              recommendations.
            </p>
            <a href="/partner/?interest=funding" className="uline">
              Explore a financial partnership
            </a>
          </>
        )}
        {kind === "contact" && (
          <>
            <h3>Registered office</h3>
            <p>
              Oke-Ogbere Housing Estate, Olorunsogo, Jegede, Ibadan, Oyo State,
              Nigeria
            </p>
            <p>CAC registration 10048294</p>
          </>
        )}
        {partner && (
          <p>
            EDEN welcomes research funding, grants, sponsorship and in-kind
            expertise. We ask partners to respect the independence of our
            findings.
          </p>
        )}
        {vol && (
          <p>
            Choose the area where you can contribute most. Include other
            interests, relevant skills and the time you can offer.
          </p>
        )}
        {news && (
          <p>
            Choose a topic for a future email update. Subscription delivery is
            not connected in this preview.
          </p>
        )}
      </div>
      <div>
        <noscript>Enable JavaScript to prepare a draft on this device.</noscript>
        <form method="post" autoComplete="off" onSubmit={review} hidden={!!draft}>
          <fieldset className="m-0 min-w-0" disabled={!ready}>
            <legend className="sr-only">{headings[kind]}</legend>
            {donate ? (
              <>
                <fieldset>
                  <legend>Frequency</legend>
                  <div className="choices">
                    {["One-off", "Monthly"].map((v, i) => (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={monthly === !!i}
                        onClick={() => setMonthly(!!i)}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <input
                    type="hidden"
                    name="Frequency"
                    value={monthly ? "Monthly" : "One-off"}
                  />
                </fieldset>
                <fieldset>
                  <legend>Choose an amount</legend>
                  <div className="choices">
                    {[5000, 10000, 25000, 50000].map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={Number(sum) === n}
                        onClick={() => setAmount(String(n))}
                      >
                        {money(n)}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label>
                  Amount in naira (₦)
                  <input
                    name="Amount"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="1000000000"
                    required
                    value={sum}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </label>
              </>
            ) : (
              <>
                {!news && (
                  <label>
                    Full name
                    <input
                      name="Name"
                      required
                      pattern=".*\S.*"
                      maxLength={100}
                    />
                  </label>
                )}
                {partner && (
                  <label>
                    Organisation
                    <input name="Organisation" maxLength={120} />
                  </label>
                )}
                <label>
                  Email address
                  <input name="Email" type="email" required maxLength={180} />
                </label>
              </>
            )}
            <label>
              {donate
                ? "Support"
                : partner
                  ? "Partnership type"
                  : news
                    ? "Updates about"
                    : vol
                      ? "Area of interest"
                      : "Subject"}
              <select
                name="Interest"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                {options[kind].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            {vol && (
              <label>
                Hours available per week
                <input
                  name="Hours per week"
                  type="number"
                  min="1"
                  max="168"
                  required
                />
              </label>
            )}
            {!news && !donate && (
              <label>
                {vol
                  ? "Skills and motivation"
                  : partner
                    ? "Your proposal"
                    : "Message"}
                <textarea
                  name="Message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
            )}
            {donate && monthly && Number(sum) > 0 && (
              <p aria-live="polite">Over 12 months · {money(Number(sum) * 12)}</p>
            )}
            <button className="btn green" type="submit">
              {donate ? "Review contribution" : "Preview draft"}
            </button>
          </fieldset>
        </form>
        {draft && (
          <div id="draft" tabIndex={-1}>
            <h3 className="flex items-center gap-2">
              <Check /> Your draft
            </h3>
            <p className="draft">{draft}</p>
            <div className="actions">
              <a
                download={"EDEN-" + kind + "-draft.txt"}
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(draft)
                }
                className="btn green"
              >
                <Download size={18} />
                Save draft
              </a>
              <button className="btn borderbtn" onClick={() => setDraft("")}>
                Edit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
