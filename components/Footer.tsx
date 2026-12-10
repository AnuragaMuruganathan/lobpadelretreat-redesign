import { EMAIL, FACEBOOK, INSTAGRAM, NAV, TERMS, WHATSAPP } from "@/lib/site";
import { Facebook, Instagram, Mail, WhatsApp } from "./icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <a className="logo" href="#home" aria-label="LOB Padel Retreats Bali, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/images/logo-white.svg" alt="LOB Padel Retreats Bali" width={72} height={72} loading="lazy" />
        </a>
        <nav className="foot-nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="socials">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <Mail />
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <WhatsApp />
          </a>
        </div>
        <div className="foot-base">
          <span>© 2026 LOB Padel Retreats Bali</span>
          <a href={TERMS} target="_blank" rel="noopener">
            Retreat terms and conditions
          </a>
        </div>
      </div>
    </footer>
  );
}
