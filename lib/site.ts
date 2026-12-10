export const WHATSAPP = "https://api.whatsapp.com/send?phone=6281237894823";
export const WHATSAPP_DISPLAY = "+62 812 3789 4823";
export const EMAIL = "lobpadelbali@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/lob_padelretreatsbali";
export const FACEBOOK = "https://www.facebook.com/share/1Ax6b2RFri/?mibextid=wwXIfr";
export const TERMS = "/docs/lob-padel-retreats-terms.pdf";

export const NAV = [
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "retreats", label: "Retreats" },
  { id: "join", label: "How to join" },
  { id: "corporate", label: "Corporate" },
  { id: "charity", label: "Charity" },
  { id: "contact", label: "Contact" },
] as const;

/** Natural size of the largest file of each image and the widths generated. */
export const IMAGES = {
  // 2:3 portrait crops made for the tall experience panels
  "exp-academy-p": { w: 720, h: 1080, sizes: [480, 720] },
  "exp-hotels-p": { w: 720, h: 1080, sizes: [480, 720] },
  "exp-culture-p": { w: 720, h: 1080, sizes: [480, 720] },
  "exp-energy-p": { w: 720, h: 1080, sizes: [480, 720] },
  "exp-community-p": { w: 720, h: 1080, sizes: [480, 720] },
  "exp-wellness-p": { w: 720, h: 1080, sizes: [480, 720] },
  dream: { w: 1350, h: 1080, sizes: [720, 1350] },
  join: { w: 1707, h: 2560, sizes: [720, 1440] },
  "charity-court": { w: 1274, h: 916, sizes: [720, 1274] },
  journey: { w: 1707, h: 2560, sizes: [720, 1440] },
  story: { w: 1549, h: 876, sizes: [720, 1440] },
  founders: { w: 1066, h: 1600, sizes: [720, 1066] },
  community: { w: 1350, h: 1080, sizes: [720, 1350] },
  who: { w: 1707, h: 1365, sizes: [720, 1440] },
  nodates: { w: 1280, h: 853, sizes: [720, 1280] },
  "corp-1day": { w: 1707, h: 2560, sizes: [720, 1440] },
  "corp-2day": { w: 1200, h: 1600, sizes: [720, 1200] },
  "charity-hero": { w: 1600, h: 1200, sizes: [720, 1440] },
  permata: { w: 1280, h: 960, sizes: [720, 1280] },
  widya: { w: 706, h: 703, sizes: [706] },
} as const;

export type ImageName = keyof typeof IMAGES;

export const PARTNERS = [
  { file: "logo-jungle-padel.webp", name: "Jungle Padel", w: 436, h: 240 },
  { file: "logo-flex-bali.webp", name: "FLEX Bali", w: 480, h: 80 },
  { file: "logo-soko.webp", name: "SOKO", w: 480, h: 92 },
  { file: "logo-motion.webp", name: "Motion by Murrays", w: 480, h: 228 },
  { file: "logo-bbb.webp", name: "Bali Better Breathing", w: 216, h: 240 },
  { file: "logo-hidden-paradise.webp", name: "Hidden Paradise Ubud Hotel", w: 389, h: 240 },
] as const;
