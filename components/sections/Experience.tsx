import Img from "../Img";
import Kin from "../Kin";
import type { ImageName } from "@/lib/site";

const ITEMS: { title: string; img: ImageName; alt: string; pos?: string }[] = [
  { title: "Padel Academy", img: "exp-academy-p", alt: "Hands joined over a padel racket", pos: "50% 40%" },
  { title: "Stay at boutique hotels", img: "exp-hotels-p", alt: "Infinity pool and loungers under palm trees", pos: "50% 60%" },
  { title: "Explore local culture", img: "exp-culture-p", alt: "Balinese woman carrying a temple offering", pos: "50% 40%" },
  { title: "Live Bali’s energy", img: "exp-energy-p", alt: "Handara temple gate in the misty highlands", pos: "50% 50%" },
  { title: "Community", img: "exp-community-p", alt: "Players chatting by the net between games", pos: "50% 45%" },
  { title: "Wellness & recovery", img: "exp-wellness-p", alt: "Assisted stretching during a recovery session", pos: "40% 50%" },
];

export default function Experience() {
  return (
    <section id="experience" className="frame experience" aria-labelledby="experience-title">
      <div className="court">
        <div className="tile text on-cream exp-head" data-tile>
          <h2 id="experience-title" className="h2">
            <Kin parts={[{ b: "What" }, "you’ll experience"]} />
          </h2>
          <p data-fade>Step into a retreat where your game improves, your soul restores and you leave recharged and inspired.</p>
        </div>
        <div className="exp-strip">
          {ITEMS.map((it) => (
            <article className="exp-panel" key={it.title} data-tile>
              <Img name={it.img} alt={it.alt} sizes="(min-width: 1024px) 33vw, 50vw" position={it.pos} />
              <h3>{it.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
