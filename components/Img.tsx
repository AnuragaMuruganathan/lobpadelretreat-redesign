/* eslint-disable @next/next/no-img-element -- images are pre-optimised WebP with a hand-written srcset (images.unoptimized) */
import { IMAGES, type ImageName } from "@/lib/site";

type Props = {
  name: ImageName;
  alt: string;
  /** CSS sizes attribute: how wide the image is shown. */
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

export default function Img({ name, alt, sizes, priority, className, position }: Props) {
  const meta = IMAGES[name];
  const widths = meta.sizes as readonly number[];
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  return (
    <img
      src={`/images/${name}-${widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`img-cover ${className ?? ""}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
