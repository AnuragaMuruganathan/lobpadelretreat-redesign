"use client";

import { useEffect, useRef, useState } from "react";

/** Background loop: muted, no controls, plays only while on screen. Reduced-motion visitors get the still poster. */
export default function HeroVideo() {
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStill(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Start after the page has loaded (the poster is the first paint), and
  // pause while off screen to save data, battery and CPU.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    let io: IntersectionObserver | undefined;
    const begin = () => {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
      io.observe(v);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    return () => {
      window.removeEventListener("load", begin);
      io?.disconnect();
    };
  }, [still]);

  if (still) {
    // eslint-disable-next-line @next/next/no-img-element -- poster still for reduced motion
    return <img src="/media/hero-poster.webp" alt="" width={720} height={1280} />;
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- first frame, shown until the loop starts */}
      <img src="/media/hero-poster.webp" alt="" width={720} height={1280} fetchPriority="high" decoding="async" />
      <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/media/hero.mp4" type="video/mp4" />
    </video>
    </>
  );
}
