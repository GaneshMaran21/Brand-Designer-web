"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MultiFormatImage } from "@/components/multi-format-image";
import { FadeIn } from "@/components/motion/fade-in";
import { CarouselNav } from "@/components/ui/carousel-nav";
import { portfolioVideos } from "@/lib/media";

function prefetchVideoMetadata(src: string) {
  if (typeof document === "undefined") return;
  const v = document.createElement("video");
  v.preload = "metadata";
  v.src = src;
}

export function VideoReel() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());
  const [sectionInView, setSectionInView] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    dragFree: false,
  });
  const [selected, setSelected] = useState(0);
  const [slidesInView, setSlidesInView] = useState<number[]>([0]);
  const prefetchDone = useRef(new Set<string>());

  const pauseAllExcept = useCallback((exceptIndex: number | null) => {
    videoRefs.current.forEach((el, idx) => {
      if (exceptIndex !== null && idx === exceptIndex) return;
      if (!el.paused) el.pause();
    });
  }, []);

  const pauseAll = useCallback(() => {
    pauseAllExcept(null);
  }, [pauseAllExcept]);

  const registerVideo = useCallback(
    (index: number, el: HTMLVideoElement | null) => {
      if (el) videoRefs.current.set(index, el);
      else videoRefs.current.delete(index);
    },
    [],
  );

  const onVideoPlay = useCallback(
    (index: number) => {
      pauseAllExcept(index);
    },
    [pauseAllExcept],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setSlidesInView(emblaApi.slidesInView());
  }, [emblaApi]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("init", onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    const t = window.setTimeout(() => {
      onSelect();
    }, 0);
    return () => {
      window.clearTimeout(t);
      emblaApi.off("init", onSelect);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    pauseAll();
  }, [selected, pauseAll]);

  useEffect(() => {
    if (!sectionInView) pauseAll();
  }, [sectionInView, pauseAll]);

  useEffect(() => {
    const len = portfolioVideos.length;
    const prev = (selected - 1 + len) % len;
    const next = (selected + 1) % len;
    [prev, selected, next].forEach((idx) => {
      const src = portfolioVideos[idx]?.src;
      if (!src || prefetchDone.current.has(src)) return;
      prefetchDone.current.add(src);
      prefetchVideoMetadata(src);
    });
  }, [selected]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const loadMap = useMemo(() => {
    const set = new Set(slidesInView);
    const len = portfolioVideos.length;
    set.add((selected - 1 + len) % len);
    set.add((selected + 1) % len);
    set.add(selected);
    if (sectionInView) set.add(0);
    return set;
  }, [slidesInView, selected, sectionInView]);

  const autoplayFirst =
    sectionInView && selected === 0 && !reduceMotion;

  useEffect(() => {
    if (!autoplayFirst) return;

    const el = videoRefs.current.get(0);
    if (!el) return;

    pauseAllExcept(0);

    const startPlayback = () => {
      el.muted = true;
      void el.play().catch(() => {});
    };

    if (el.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      startPlayback();
    } else {
      el.addEventListener("loadeddata", startPlayback, { once: true });
    }

    return () => {
      el.removeEventListener("loadeddata", startPlayback);
      el.pause();
    };
  }, [autoplayFirst, pauseAllExcept]);

  return (
    <section
      ref={sectionRef}
      id="motion"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
    >
      <FadeIn>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Motion & voice-led films
            </h2>
            {/* <p className="mt-2 max-w-xl text-[var(--fg-muted)]">
              Swipe on mobile—only nearby clips load metadata so browsing stays
              light. Upload MP4s to{" "}
              <code className="rounded-md bg-[var(--glass-bg)] px-1.5 py-0.5 text-xs">
                Ishwarya_portfolio/videos/
              </code>{" "}
              as{" "}
              <code className="rounded-md bg-[var(--glass-bg)] px-1.5 py-0.5 text-xs">
                1.mp4
              </code>
              …{" "}
              <code className="rounded-md bg-[var(--glass-bg)] px-1.5 py-0.5 text-xs">
                11.mp4
              </code>
              .
            </p> */}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.08} className="mt-10">
        <div className="glass-panel overflow-hidden p-3 sm:p-4">
          <div ref={emblaRef} className="overflow-hidden rounded-xl">
            <div className="flex touch-pan-y -ml-4">
              {portfolioVideos.map((video, index) => {
                const shouldLoad = loadMap.has(index);
                return (
                  <div
                    key={video.id}
                    className="flex min-w-0 shrink-0 basis-[78%] justify-center pl-4 sm:basis-[44%] lg:basis-[30%]"
                  >
                    <figure className="flex w-full max-w-[min(100%,340px)] flex-col gap-3 sm:max-w-[360px]">
                      <div className="relative overflow-hidden rounded-xl border border-[var(--glass-border)] bg-black shadow-inner">
                        <div className="relative mx-auto aspect-[9/16] w-full max-h-[min(82vh,640px)]">
                          <VideoSlide
                            index={index}
                            src={shouldLoad ? video.src : undefined}
                            posterCandidates={video.posterCandidates}
                            title={video.title}
                            preload={autoplayFirst && index === 0 ? "auto" : "metadata"}
                            registerVideo={registerVideo}
                            onVideoPlay={onVideoPlay}
                          />
                        </div>
                      </div>
                      <figcaption className="px-1">
                        <p className="text-sm font-semibold">{video.title}</p>
                        <p className="text-xs text-[var(--fg-muted)]">
                          Slide {index + 1} / {portfolioVideos.length}
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                );
              })}
            </div>
          </div>
          <CarouselNav
            onPrev={scrollPrev}
            onNext={scrollNext}
            canPrev={true}
            canNext={true}
            current={selected + 1}
            total={portfolioVideos.length}
            prevLabel="Previous video"
            nextLabel="Next video"
          />
        </div>
      </FadeIn>
    </section>
  );
}

function PosterBackdrop({ candidates }: { candidates: string[] }) {
  if (candidates.length === 0) {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black"
        aria-hidden
      />
    );
  }

  return (
    <MultiFormatImage
      candidates={candidates}
      alt=""
      sizes="(max-width: 640px) 80vw, 360px"
      className="object-contain"
    />
  );
}

function VideoSlide({
  index,
  src,
  posterCandidates,
  title,
  preload = "metadata",
  registerVideo,
  onVideoPlay,
}: {
  index: number;
  src?: string;
  posterCandidates: string[];
  title: string;
  preload?: "auto" | "metadata" | "none";
  registerVideo: (index: number, el: HTMLVideoElement | null) => void;
  onVideoPlay: (index: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mediaReady, setMediaReady] = useState(false);

  const setRef = useCallback(
    (el: HTMLVideoElement | null) => {
      ref.current = el;
      registerVideo(index, el);
    },
    [index, registerVideo],
  );

  useEffect(() => {
    setMediaReady(false);
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    el.load();
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;

    const handlePlay = () => onVideoPlay(index);
    el.addEventListener("play", handlePlay);
    return () => el.removeEventListener("play", handlePlay);
  }, [index, onVideoPlay, src]);

  const showPoster = !src || !mediaReady;

  return (
    <div className="absolute inset-0">
      {showPoster ? <PosterBackdrop candidates={posterCandidates} /> : null}

      {!src ? (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/25"
          role="status"
        >
          <span className="rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
            Loading…
          </span>
        </div>
      ) : (
        <video
          ref={setRef}
          src={src}
          className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${
            mediaReady ? "opacity-100" : "opacity-0"
          }`}
          controls
          playsInline
          preload={preload}
          poster={posterCandidates[0]}
          aria-label={title}
          onLoadedData={() => setMediaReady(true)}
          onCanPlay={() => setMediaReady(true)}
        >
          Your browser does not support embedded video.
        </video>
      )}
    </div>
  );
}
