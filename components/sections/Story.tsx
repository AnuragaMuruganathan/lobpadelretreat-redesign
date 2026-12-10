"use client";

import { useState } from "react";
import Img from "../Img";
import Kin from "../Kin";
import type { ImageName } from "@/lib/site";
import { Arrow } from "../icons";

const TABS: { id: string; label: string; title: [string, string]; text: string; img: ImageName; alt: string; pos: string }[] = [
  {
    id: "dream",
    label: "The dream",
    title: ["The", "Dream"],
    text: "More than a padel retreat for fun or a better game. We blend high-level coaching, restorative practices and a deep connection to the real Bali, so you leave stronger on court and in yourself.",
    img: "founders",
    alt: "The LOB founders at the Jungle Padel Ubud anniversary",
    pos: "50% 0%",
  },
  {
    id: "journey",
    label: "The journey",
    title: ["The", "Journey"],
    text: "A three-month stay became five years of bringing padel to Indonesia through Jungle Padel: the first pro tournaments, the first national coach and team, and a partnership with M3, the world’s leading academy.",
    img: "journey",
    alt: "The Jungle Padel team on the blue court",
    pos: "50% 40%",
  },
  {
    id: "story",
    label: "Our story",
    title: ["Our", "Story"],
    text: "Lob was born from a deep love for authentic Bali and a retreat we took over ten years ago that showed us the power of pausing, resetting and reconnecting. Padel sits at the heart of it.",
    img: "story",
    alt: "Twin waterfalls at Beji Guwang, Bali",
    pos: "50% 50%",
  },
];

export default function Story() {
  const [i, setI] = useState(0);
  const t = TABS[i];

  return (
    <section id="about" className="frame story" aria-labelledby="about-title">
      <div className="court">
        <div className="tile story-media" data-tile>
          <div key={t.id} className="media swap-media">
            <Img name={t.img} alt={t.alt} sizes="(min-width: 1024px) 52vw, 100vw" position={t.pos} />
          </div>
        </div>

        <div className="tile text on-cream story-copy" data-tile>
          <div className="story-body">
            <h2 id="about-title" className="h2">
              <Kin parts={[{ b: t.title[0] }, t.title[1]]} key={t.id} />
            </h2>
            <p key={t.id} className="lead swap-text" id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${t.id}`}>
              {t.text}
            </p>
          </div>
          <div className="tabs" role="tablist" aria-label="About LOB" data-fade>
            {TABS.map((x, n) => (
              <button
                key={x.id}
                id={`story-tab-${x.id}`}
                role="tab"
                type="button"
                className="tab"
                aria-selected={n === i}
                aria-controls="story-panel"
                tabIndex={n === i ? 0 : -1}
                onClick={() => setI(n)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    const next = (i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
                    setI(next);
                    document.getElementById(`story-tab-${TABS[next].id}`)?.focus();
                  }
                }}
              >
                <span>{x.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tile text on-clay story-quote" data-tile>
          <p data-fade>Every guest leaves recharged, renewed and stronger, both in their game and in themselves.</p>
          <div data-fade style={{ marginTop: "clamp(14px, 2.4vh, 24px)" }}>
            <a className="btn btn-light" href="#retreats">
              Explore retreats <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
