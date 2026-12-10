import Img from "../Img";
import HeroVideo from "../HeroVideo";
import { Arrow, WhatsApp } from "../icons";
import { WHATSAPP } from "@/lib/site";

const LINES = ["Play.", "Explore Bali.", "Restore."];

export default function Hero() {
  return (
    <section id="home" className="frame hero" aria-label="LOB Padel Retreats Bali">
      <link rel="preload" as="image" href="/media/hero-poster.webp" fetchPriority="high" />
      <div className="court">
        <div className="tile text on-clay hero-copy" data-hero-tile style={{ ["--i" as string]: 0 }}>
          <h1 className="h-display">
            {LINES.map((l, i) => (
              <span className="kin-line" key={l}>
                <span style={{ ["--i" as string]: i }}>{l}</span>
              </span>
            ))}
          </h1>
          <div className="hero-ball-wrap" aria-hidden="true">
            <svg className="hero-ball" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="11" pathLength={1} />
              <path d="M12.6 1.1c-4.2 3.7-4.2 8.1 0 10.9s4.2 7.2 0 10.9" pathLength={1} />
            </svg>
          </div>
          <div>
            <p className="sub hero-fade">Improve your game. Unwind your soul.</p>
            <div className="hero-actions hero-fade" style={{ marginTop: "clamp(16px, 3vh, 28px)" }}>
              <a className="btn btn-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsApp /> Book your discovery call
              </a>
              <a className="btn btn-ghost" href="#retreats">
                Explore retreats <Arrow />
              </a>
            </div>
          </div>
        </div>

        <div className="tile hero-video" data-hero-tile style={{ ["--i" as string]: 1 }}>
          <HeroVideo />
        </div>

        <div className="tile photo" data-hero-tile style={{ ["--i" as string]: 2 }}>
          <div className="media">
            <Img name="dream" alt="Players stacking padel rackets on the clay court" sizes="(min-width: 1024px) 38vw, 64vw" priority position="50% 60%" />
          </div>
        </div>
        <div className="tile photo" data-hero-tile style={{ ["--i" as string]: 3 }}>
          <div className="media">
            <Img name="who" alt="Guests high-fiving after a padel session" sizes="(min-width: 1024px) 38vw, 64vw" priority position="40% 40%" />
          </div>
        </div>
      </div>
    </section>
  );
}
