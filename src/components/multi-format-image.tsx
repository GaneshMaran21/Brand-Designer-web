"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

type MultiFormatImageProps = {
  candidates: string[];
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  draggable?: boolean;
};

export function MultiFormatImage({
  candidates,
  alt,
  className = "object-cover",
  sizes,
  priority,
  loading,
  placeholder,
  blurDataURL,
  draggable = false,
}: MultiFormatImageProps) {
  const [index, setIndex] = useState(0);
  const src = candidates[index];
  const failed = !src || index >= candidates.length;

  const onError = useCallback(() => {
    setIndex((i) => i + 1);
  }, []);

  if (failed) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-[var(--glass-bg)] text-xs text-[var(--fg-muted)]"
        role="img"
        aria-label={`${alt} (unavailable)`}
      >
        —
      </div>
    );
  }

  return (
    <Image
      key={src}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
      loading={loading}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      draggable={draggable}
      onError={onError}
    />
  );
}
