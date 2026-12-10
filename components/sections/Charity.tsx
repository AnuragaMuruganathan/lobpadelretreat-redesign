import Img from "../Img";
import Kin from "../Kin";
import { Instagram } from "../icons";

const ORGS = [
  {
    name: "Yayasan Taman Permata Hati",
    text: "Monthly padel sessions with Jungle Padel for children who have lost parents or face hard family situations.",
    img: "permata" as const,
    alt: "Children of Permata Hati in their new LOB shirts",
    href: "https://www.instagram.com/baliorphandaycenter02/",
  },
  {
    name: "Yayasan Widya Guna",
    text: "A school and café near Ubud where children with disabilities are seen, supported and given education and care.",
    img: "widya" as const,
    alt: "Two students of Widya Guna arm in arm",
    href: "https://www.instagram.com/bali.volunteering/",
  },
];

export default function Charity() {
  return (
    <section id="charity" className="frame charity" aria-labelledby="charity-title">
      <div className="court">
        <div className="tile photo charity-photo-main" data-tile>
          <div className="media">
            <Img name="charity-hero" alt="Local kids giving a thumbs up at the padel club" sizes="(min-width: 1024px) 92vw, 100vw" position="45% 50%" className="drift" />
          </div>
        </div>

        <div className="tile text on-clay charity-copy" data-tile>
          <h2 id="charity-title" className="h2">
            <Kin parts={[{ b: "Together" }, "we make a difference"]} />
          </h2>
          <p data-fade>
            A share of every retreat goes straight to local organisations we know personally. We have been there, and we keep showing up, month after month.
          </p>
        </div>

        <div className="tile photo" data-tile>
          <div className="media">
            <Img name="charity-court" alt="Kids and coaches lined up at the net after training" sizes="(min-width: 1024px) 32vw, 100vw" position="50% 55%" />
          </div>
        </div>

        {ORGS.map((o) => (
          <article className="tile org" key={o.name} data-tile>
            <div className="media">
              <Img name={o.img} alt={o.alt} sizes="(min-width: 1024px) 32vw, 100vw" position="50% 35%" />
            </div>
            <div className="org-body">
              <h3 className="h3">{o.name}</h3>
              <p>{o.text}</p>
              <a href={o.href} target="_blank" rel="noopener noreferrer">
                <Instagram /> Follow on Instagram
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
