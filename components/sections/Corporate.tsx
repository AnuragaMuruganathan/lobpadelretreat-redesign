import Img from "../Img";
import Kin from "../Kin";
import { Arrow, WhatsApp } from "../icons";
import { WHATSAPP } from "@/lib/site";

const PACKAGES = [
  {
    title: ["One-day", "corporate experience"] as [string, string],
    img: "corp-1day" as const,
    alt: "A corporate team high-fiving over the net",
    pos: "50% 35%",
    items: [
      "2h padel intro with top coaches, groups of four",
      "2h friendly matches and mini-tournament",
      "Indonesian lunch",
      "Branded shirts, prizes, racket and ball hire",
      "Add-ons: transport, wellness, event manager",
    ],
  },
  {
    title: ["Two-day", "getaway"] as [string, string],
    img: "corp-2day" as const,
    alt: "A team celebrating with rackets raised on a blue court",
    pos: "50% 55%",
    items: [
      "Hotel stay 3/4* with breakfast",
      "Two lunches",
      "3h group padel coaching",
      "3h padel match",
      "Welcome pack, rackets and balls, optional transport",
    ],
  },
];

export default function Corporate() {
  return (
    <section id="corporate" className="frame corporate" aria-labelledby="corporate-title">
      <div className="court">
        <div className="tile text on-clay corp-intro" data-tile>
          <h2 id="corporate-title" className="h2">
            <Kin parts={[{ b: "Corporate" }, "team building"]} />
          </h2>
          <p className="lead" data-fade>
            A unique, energising way to boost your team’s motivation, strengthen collaboration and reward performance.
          </p>
          <div data-fade>
            <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> Secure your spot
            </a>
          </div>
        </div>

        {PACKAGES.map((p) => (
          <div className="package" key={p.img}>
            <div className="tile photo" data-tile>
              <div className="media">
                <Img name={p.img} alt={p.alt} sizes="(min-width: 1024px) 34vw, 100vw" position={p.pos} />
              </div>
            </div>
            <div className="tile text on-cream" data-tile>
              <h3 className="h3">
                <b>{p.title[0]}</b> {p.title[1]}
              </h3>
              <ul className="ticks">
                {p.items.map((it) => (
                  <li key={it} data-fade>{it}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="tile text corp-clubs" data-tile>
          <p>Tailored padel retreats for clubs, coaches and tour organisers.</p>
          <div>
            <a className="btn btn-outline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Work with us <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
