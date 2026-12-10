import Img from "../Img";
import Kin from "../Kin";
import { Arrow, Ball } from "../icons";
import { WHATSAPP } from "@/lib/site";

const LEVELS = [
  "Beginners",
  "Intermediate",
  "Advanced",
  "Women only",
  "Youth",
  "Solo travellers",
  "Couples",
  "Friends getaway",
  "Families with teenagers",
  "Corporate retreats",
];

export default function Retreats() {
  return (
    <section id="retreats" className="frame retreats" aria-labelledby="retreats-title">
      <div className="court">
        <div className="tile text on-clay who" data-tile>
          <h2 id="retreats-title" className="h2">
            <Kin parts={[{ b: "Who" }, "is it for?"]} />
          </h2>
          <div className="who-body">
            <p className="lead" data-fade>
              Focused retreats for every level. We group players by skill so everyone improves, connects and has a great time on court.
            </p>
            <ul className="chips" aria-label="Retreat options" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {LEVELS.map((l) => (
                <li key={l} className="chip" data-fade>
                  <Ball /> {l}
                </li>
              ))}
            </ul>
          </div>
          <div data-fade>
            <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Book your retreat <Arrow />
            </a>
          </div>
        </div>

        <div className="tile photo" data-tile>
          <div className="media">
            <Img name="nodates" alt="Guests in a yoga flow during the retreat" sizes="(min-width: 1024px) 68vw, 100vw" position="50% 45%" className="drift" />
          </div>
        </div>

        <div className="tile text on-cream nodates" data-tile>
          <h3 className="h2">
            <Kin parts={[{ b: "No dates," }, "no limits"]} />
          </h3>
          <p data-fade style={{ maxWidth: "46ch" }}>
            Join whenever it suits you. Before you arrive we learn your goals, then tailor the programme with our tried, tested and trusted add-ons.
          </p>
        </div>
      </div>
    </section>
  );
}
