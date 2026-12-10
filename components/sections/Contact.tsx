"use client";

import { useState } from "react";
import Kin from "../Kin";
import { Arrow, Facebook, Instagram, Mail, WhatsApp } from "../icons";
import { EMAIL, FACEBOOK, INSTAGRAM, TERMS, WHATSAPP, WHATSAPP_DISPLAY } from "@/lib/site";

const LEVELS = ["Starter", "Intermediate", "Advanced"];

export default function Contact() {
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; agree?: string }>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const next = {
      name: name ? undefined : "Add your name",
      email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Add an email like you@mail.com",
      agree: f.get("agree") ? undefined : "Tick the box to agree to the terms",
    };
    setErrors(next);
    const first = (["name", "email", "agree"] as const).find((k) => next[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setNote(next.agree && !next.name && !next.email ? next.agree + "." : "");
      return;
    }
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${f.get("phone") ?? ""}`,
      `Level: ${f.get("level") ?? "Not set"}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Retreat enquiry from " + name)}&body=${encodeURIComponent(body)}`;
    setNote("Thank you! Your email app is opening with your message ready to send.");
    form.reset();
  };

  return (
    <section id="contact" className="frame contact last" aria-labelledby="contact-title">
      <div className="court">
        <div className="tile text contact-form" data-tile>
          <h2 id="contact-title" className="h2">
            <Kin parts={[{ b: "Get in touch" }, "with us!"]} />
          </h2>
          <form onSubmit={submit} noValidate style={{ display: "grid", gap: "clamp(10px, 1.8vh, 16px)" }}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="c-name">
                  Name {errors.name && <span className="err" id="c-name-err">{errors.name}</span>}
                </label>
                <input id="c-name" name="name" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "c-name-err" : undefined} />
              </div>
              <div className="field">
                <label htmlFor="c-email">
                  Email {errors.email && <span className="err" id="c-email-err">{errors.email}</span>}
                </label>
                <input id="c-email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "c-email-err" : undefined} />
              </div>
              <div className="field">
                <label htmlFor="c-phone">Phone number</label>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="legend" style={{ marginBottom: 4 }}>Your level</legend>
                <div className="levels">
                  {LEVELS.map((l) => (
                    <label className="level" key={l}>
                      <input type="radio" name="level" value={l} />
                      <span>{l}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="field full">
                <label htmlFor="c-message">Message</label>
                <textarea id="c-message" name="message" rows={3} />
              </div>
            </div>
            <div className="form-foot">
              <label className="agree">
                <input type="checkbox" name="agree" aria-invalid={errors.agree ? true : undefined} />
                <span>
                  I agree to the{" "}
                  <a href={TERMS} target="_blank" rel="noopener">
                    terms and conditions
                  </a>
                </span>
              </label>
              <button className="btn" type="submit">
                Send message <Arrow />
              </button>
            </div>
            <p className="form-note" role="status" aria-live="polite">{note}</p>
          </form>
        </div>

        <div className="tile text on-clay contact-info" data-tile>
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo */}
          <img src="/images/logo-white.svg" alt="" width={140} height={140} loading="lazy" className="contact-logo" />
          <p className="contact-line">Your Bali padel retreat starts with a message.</p>
          <div className="contact-lines">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> {WHATSAPP_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`}>
              <Mail /> {EMAIL}
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <Instagram /> @lob_padelretreatsbali
            </a>
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
              <Facebook /> LOB Padel Retreats
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
