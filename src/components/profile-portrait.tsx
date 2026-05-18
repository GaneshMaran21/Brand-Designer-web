"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { siteConfig } from "@/lib/site-config";

type ProfilePortraitProps = {
  variant: "hero" | "about";
  priority?: boolean;
  className?: string;
};

export function ProfilePortrait({
  variant,
  priority = false,
  className = "object-cover object-top",
}: ProfilePortraitProps) {
  const [broken, setBroken] = useState(false);
  const src =
    variant === "hero"
      ? siteConfig.heroProfileImage
      : siteConfig.aboutProfileImage;

  const envHint =
    variant === "hero"
      ? "NEXT_PUBLIC_HERO_PROFILE_IMAGE_URL"
      : "NEXT_PUBLIC_ABOUT_PROFILE_IMAGE_URL";

  const onError = useCallback(() => {
    setBroken(true);
  }, []);

  if (broken) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[var(--glass-bg)] p-4 text-center"
        role="img"
        aria-label={`${siteConfig.name} portrait placeholder`}
      >
        <span className="font-display text-3xl font-semibold text-gradient-neon">
          IS
        </span>
        <span className="text-xs text-[var(--fg-muted)]">
          Set{" "}
          <code className="rounded bg-[var(--glass-highlight)] px-1 py-0.5">
            {envHint}
          </code>
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`Portrait of ${siteConfig.name}, brand designer`}
      fill
      priority={priority}
      sizes={
        variant === "hero"
          ? "(max-width: 1024px) 260px, 280px"
          : "(max-width: 768px) 88vw, 380px"
      }
      className={className}
      onError={onError}
    />
  );
}
