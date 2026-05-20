"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { MultiFormatImage } from "@/components/multi-format-image";
import { FadeIn } from "@/components/motion/fade-in";
import { CarouselNav } from "@/components/ui/carousel-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolioImages } from "@/lib/media";

function GalleryHeader() {
  return (
    <>
      <SectionHeading
        eyebrow="Still work"
        title={<span className="text-gradient-neon">Poster wall</span>}
        description="Campaign artwork and print explorations from the studio."
        className="max-w-xl"
      />
      <p className="shrink-0 text-sm font-medium tabular-nums text-[var(--fg-muted)]">
        {portfolioImages.length} projects
      </p>
    </>
  );
}

export function ImageGallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [page, setPage] = useState(1);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    setPage(emblaApi.selectedScrollSnap() + 1);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="still" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <FadeIn>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <GalleryHeader />
        </div>
      </FadeIn>

      <FadeIn delay={0.05} className="mt-8">
        <p className="mb-3 text-xs text-[var(--fg-muted)]">
          Drag the row to browse · pull a card for a playful wiggle
        </p>

        <div className="glass-panel overflow-hidden p-3 sm:p-4">
          <div ref={emblaRef} className="embla-drag overflow-hidden">
            <div className="flex touch-pan-y gap-3 sm:gap-4">
              {portfolioImages.map((img, idx) => (
                <div
                  key={img.id}
                  className="min-w-0 shrink-0 basis-[44%] sm:basis-[30%] md:basis-[24%] lg:basis-[19%]"
                >
                  <GlassCard draggable className="overflow-hidden rounded-xl p-1.5">
                    <div className="relative h-32 w-full overflow-hidden rounded-lg sm:h-36">
                      <MultiFormatImage
                        candidates={img.srcCandidates}
                        alt={img.alt}
                        sizes="(max-width: 640px) 44vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading={idx < 8 ? "eager" : "lazy"}
                        priority={idx < 4}
                        placeholder={img.blurDataURL ? "blur" : "empty"}
                        blurDataURL={img.blurDataURL}
                        draggable={false}
                      />
                    </div>
                    {img.title ? (
                      <p className="truncate px-2 pb-2 pt-1.5 text-xs font-semibold">
                        {img.title}
                      </p>
                    ) : null}
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
          <CarouselNav
            onPrev={() => emblaApi?.scrollPrev()}
            onNext={() => emblaApi?.scrollNext()}
            canPrev={canPrev}
            canNext={canNext}
            current={page}
            total={portfolioImages.length}
            prevLabel="Previous posters"
            nextLabel="Next posters"
          />
        </div>
      </FadeIn>
    </section>
  );
}
