/* eslint-disable @next/next/no-img-element -- partner logos are small pre-sized WebP files */
import Img from "../Img";
import { Arrow } from "../icons";
import { PARTNERS, WHATSAPP } from "@/lib/site";

const STATEMENT = "An exclusive community for those ready to create the best version of themselves.";

export default function Community() {
  const words = STATEMENT.split(" ");
  const logos = [...PARTNERS, ...PARTNERS];
  return (
    <section id="community" className="frame community" aria-labelledby="community-title">
      <div className="court">
        <div className="tile community-hero" data-tile>
          <div className="media">
            <Img name="community" alt="" sizes="(max-width: 1023px) 220vw, 100vw" position="50% 40%" className="drift" />
          </div>
          <div>
            <h2 id="community-title" className="statement">
              {words.map((w, i) => (
                <span key={i}>
                  <span className="w">{w}</span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>
            <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer" data-fade>
              Join the movement <Arrow />
            </a>
          </div>
        </div>

        <div className="partners" data-tile>
          <h2>
            <span>
              <b>Our trusted</b> partners
            </span>
          </h2>
          <div className="marquee" tabIndex={0} role="region" aria-label="Partner logos (focus to pause)">
            <ul className="marquee-track" style={{ listStyle: "none", margin: 0 }}>
              {logos.map((p, i) => (
                <li key={i} aria-hidden={i >= PARTNERS.length ? true : undefined}>
                  <img
                    src={`/images/${p.file}`}
                    alt={i >= PARTNERS.length ? "" : p.name}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
