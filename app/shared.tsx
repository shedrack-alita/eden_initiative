import { readers, themes } from "./content";
import { HandHeart, Handshake, Users } from "lucide-react";

export function Photo({ photo }: { photo: string }) {
  return (
    <img
      loading="lazy"
      decoding="async"
      alt=""
      width={764}
      height={508}
      src={`/optimized/${photo}-764.webp`}
      srcSet={`/optimized/${photo}-480.webp 480w, /optimized/${photo}-764.webp 764w`}
      sizes="(max-width: 780px) 89vw, (max-width: 1200px) 45vw, 560px"
    />
  );
}

export function Cards({ rows }: { rows: typeof readers }) {
  return (
    <div className="cards">
      {rows.map((m) => (
        <a className="card" key={m.id} href={"/knowledge/?read=" + m.id}>
          <div className="crop">
            <Photo photo={m.photo} />
          </div>
          <div className="meta">
            Sample · {m.type} · {themes[m.topic].short}
          </div>
          <h3>{m.title}</h3>
          <p>{m.lead}</p>
        </a>
      ))}
    </div>
  );
}
export function Involve() {
  return (
    <div className="cards involve">
      {[
        {
          icon: <Users />,
          label: "Volunteer",
          id: "volunteer",
          text: "Share your time and skills in research, outreach, communications or programme support.",
        },
        {
          icon: <Handshake />,
          label: "Partner with us",
          id: "partner",
          text: "Collaborate on a study, support a learning programme or become a financial partner.",
        },
        {
          icon: <HandHeart />,
          label: "Donate",
          id: "donate",
          text: "Explore one-off and monthly contributions to EDEN’s work.",
        },
      ].map((item) => (
        <a className="service" href={"/" + item.id + "/"} key={item.id}>
          {item.icon}
          <h3>{item.label}</h3>
          <p>{item.text}</p>
        </a>
      ))}
    </div>
  );
}
