import Image from "next/image";
import { portfolioImages } from "@/lib/media";

export function WorkMarquee() {
  const picks = portfolioImages.slice(0, 14);
  const loop = [...picks, ...picks];

  return (
    <section
      id="work"
      aria-label="Featured work strip"
      className="relative overflow-hidden py-10"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-base)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-base)] to-transparent" />
      <div className="marquee-track gap-4 px-4">
        {loop.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            className="glass-card relative h-36 w-28 shrink-0 overflow-hidden rounded-xl sm:h-40 sm:w-32"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 128px, 160px"
              className="object-cover"
              placeholder={img.blurDataURL ? "blur" : "empty"}
              blurDataURL={img.blurDataURL}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
