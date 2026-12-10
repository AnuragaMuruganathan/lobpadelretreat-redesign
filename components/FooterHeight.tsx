"use client";

import { useEffect } from "react";

/** Writes the real footer height into --footer-h so the last section + footer fill one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const last = document.querySelector<HTMLElement>("main > .frame.last");
    if (!footer || !last) return;
    // ResizeObserver reports the size after layout, so no forced reflow on load.
    const ro = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize?.[0];
      const h = `${Math.round(box ? box.blockSize : footer.offsetHeight)}px`;
      if (last.style.getPropertyValue("--footer-h") !== h) last.style.setProperty("--footer-h", h);
    });
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
