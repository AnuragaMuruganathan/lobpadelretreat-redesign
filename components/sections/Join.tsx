"use client";

import { useState } from "react";
import Img from "../Img";
import Kin from "../Kin";
import { WhatsApp } from "../icons";
import { WHATSAPP } from "@/lib/site";

const STEPS = [
  {
    id: "plan",
    label: "Plan",
    text: "Fill in the quick contact form with your level, goals and time. We then schedule a free one-to-one call to shape your retreat.",
  },
  {
    id: "book",
    label: "Book",
    text: "We take care of everything. Once confirmed, you receive an information pack with all you need for your Bali padel and wellness journey.",
  },
  {
    id: "retreats",
    label: "Retreats",
    text: "Beginners, intermediate, advanced, women only, solo travellers, couples, friends, families with teenagers and corporate teams. All levels welcome.",
  },
  {
    id: "support",
    label: "Local support",
    text: "From the moment you land, our team is a message or call away for help, fixes or recommendations, so you can simply enjoy.",
  },
];

export default function Join() {
  const [i, setI] = useState(0);
  const s = STEPS[i];

  return (
    <section id="join" className="frame join" aria-labelledby="join-title">
      <div className="court">
        <div className="tile photo join-photo" data-tile>
          <div className="media">
            <Img name="join" alt="Player stretching for a low ball on the blue court" sizes="(min-width: 1024px) 40vw, 100vw" position="50% 55%" className="drift" />
          </div>
        </div>

        <div className="tile text on-cream join-steps" data-tile>
          <h2 id="join-title" className="h2">
            <Kin parts={[{ b: "How" }, "to join our retreats"]} />
          </h2>
          <div className="step-word" aria-hidden="true">
            <span key={s.id} data-word={s.label} />
          </div>
          <div className="step-tabs" role="tablist" aria-label="Steps to join" data-fade>
            {STEPS.map((x, n) => (
              <button
                key={x.id}
                id={`step-tab-${x.id}`}
                type="button"
                role="tab"
                className="step-tab"
                aria-selected={n === i}
                aria-controls="step-panel"
                tabIndex={n === i ? 0 : -1}
                onClick={() => setI(n)}
                onMouseEnter={() => setI(n)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    const next = (i + (e.key === "ArrowRight" ? 1 : STEPS.length - 1)) % STEPS.length;
                    setI(next);
                    document.getElementById(`step-tab-${STEPS[next].id}`)?.focus();
                  }
                }}
              >
                <span className="bar" aria-hidden="true" />
                {x.label}
              </button>
            ))}
          </div>
          <div className="step-panel" id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${s.id}`}>
            <p key={s.id} className="swap-text">
              {s.text}
            </p>
          </div>
        </div>

        <div className="tile text on-clay join-cta" data-tile>
          <p>Free one-to-one call to plan your retreat.</p>
          <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <WhatsApp /> Book your discovery call
          </a>
        </div>
      </div>
    </section>
  );
}
