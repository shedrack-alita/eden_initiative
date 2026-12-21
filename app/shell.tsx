"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Menu, X, Heart, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { methods, name } from "./content";
const SearchDialog = dynamic(() => import("./search"));

const groups = [
  { label: "Home", url: "/" },
  {
    label: "About",
    links: [
      ["About EDEN", "/about/"],
      ["Vision and mission", "/about/#mission"],
      ["Trustees and governance", "/about/#trustees"],
      ["News and events", "/news/"],
    ],
  },
  {
    label: "Our Work",
    links: [
      ["How we work", "/work/"],
      ["Focus areas", "/focus/"],
      ...methods.map((m) => [m.title, "/work/#" + m.id]),
      ["Projects", "/projects/"],
    ],
  },
  { label: "Knowledge Hub", url: "/knowledge/" },
  {
    label: "Get Involved",
    links: [
      ["Ways to get involved", "/involved/"],
      ["Volunteer", "/volunteer/"],
      ["Partner with us", "/partner/"],
      ["Financial partnerships", "/partner/?interest=funding"],
      ["Newsletter", "/newsletter/"],
    ],
  },
  { label: "Contact", url: "/contact/" },
];
export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const [active, set] = useState(""),
    [mobile, toggle] = useState(false);
  const path = usePathname(),
    ref = useRef<HTMLElement>(null);
  function close() {
    set("");
    toggle(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", keys);
    };
  }, []);
  return (
    <header ref={ref}>
      <div className="wrap bar">
        <a className="brand" href="/" aria-label="EDEN home">
          <picture>
            <source
              media="(max-width:600px)"
              srcSet="/assets/EDEN_Wordmark_Only.svg"
            />
            <img src="/assets/EDEN_Primary_Solid.svg" alt={name} />
          </picture>
        </a>
        <nav className={mobile ? "opened" : ""} id="nav" aria-label="Main">
          {groups.map((g) => (
            <div
              key={g.label}
              className={
                "navitem " +
                (g.url === path || g.links?.some(([, s]) => s === path)
                  ? "active"
                  : "")
              }
            >
              {g.url ? (
                <a
                  onClick={close}
                  href={g.url}
                  aria-current={g.url === path ? "page" : undefined}
                >
                  {g.label}
                </a>
              ) : (
                <>
                  <button
                    aria-expanded={active === g.label}
                    onClick={() => set(active === g.label ? "" : g.label)}
                  >
                    {g.label}
                    <ChevronDown size={15} />
                  </button>
                  {active === g.label && (
                    <div className="dropdown">
                      {g.links?.map(([l, u]) => (
                        <a key={u} onClick={close} href={u}>
                          {l}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="controls">
          <button
            ref={searchButton}
            className="icon search"
            aria-label="Search EDEN"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={() => {
              close();
              setSearchOpen(true);
            }}
          >
            <Search size={23} />
          </button>
          {searchOpen && (
            <SearchDialog
              close={() => {
                setSearchOpen(false);
                searchButton.current?.focus();
              }}
            />
          )}
          <a href="/donate/" className="btn green">
            <Heart size={18} />
            Donate
          </a>
          <button
            aria-controls="nav"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            className="icon burger"
            onClick={() => {
              toggle(!mobile);
              set("");
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
