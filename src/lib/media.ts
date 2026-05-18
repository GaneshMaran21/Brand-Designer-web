/**
 * Media manifest for Vercel Blob under `Ishwarya_portfolio/`.
 *
 * Set in `.env` (see `.env.example`):
 *   NEXT_PUBLIC_MEDIA_CDN_PREFIX → base folder URL (no trailing slash)
 *   NEXT_PUBLIC_PROFILE_IMAGE_URL → full profile image URL
 *
 * Upload layout on Blob:
 *   Ishwarya_portfolio/Profile_Picture.png   (or use PROFILE env only)
 *   Ishwarya_portfolio/images/01.png … 22.png
 *   Ishwarya_portfolio/videos/1.mp4 … 11.mp4
 *   Ishwarya_portfolio/images/posters/1.png … (optional thumbnails)
 *
 * Change file extensions in the helpers below if you use .webp / .jpg instead.
 */

const CDN = process.env.NEXT_PUBLIC_MEDIA_CDN_PREFIX?.replace(/\/$/, "") ?? "";

function resolveUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return CDN ? `${CDN}${path}` : path;
}

function imageFile(n: number, ext = "png") {
  return resolveUrl(`/images/${String(n).padStart(2, "0")}.${ext}`);
}

function videoFile(n: number, ext = "mp4") {
  return resolveUrl(`/videos/${n}.${ext}`);
}

function videoPosterFile(n: number, ext = "png") {
  return resolveUrl(`/images/posters/${n}.${ext}`);
}

export type PortfolioImage = {
  id: string;
  src: string;
  alt: string;
  title?: string;
  blurDataURL?: string;
};

export type PortfolioVideo = {
  id: string;
  src: string;
  poster?: string;
  title: string;
};

const IMAGE_COUNT = 22;
const VIDEO_COUNT = 11;

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAALCAABAAEBAREA/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAG/AP/Z";

/** Project posters — upload to Blob: `Ishwarya_portfolio/images/01.png` … `22.png` */
export const portfolioImages: PortfolioImage[] = Array.from(
  { length: IMAGE_COUNT },
  (_, i) => {
    const n = i + 1;
    return {
      id: `img-${n}`,
      src: imageFile(n),
      alt: `Iswarya portfolio poster ${n}`,
      title: `Project ${n}`,
      blurDataURL,
    };
  },
);

const videoTitles = [
  "Introduction Clip",
  "Day 1 of learning",
  "Day 2 of learning",
  "Day 3 of learning",
  "Day 4 of learning",
  "Day 5 of learning",
  "Day 6 of learning",
  "Day 7 of learning",
  "Day 8 of learning",
  "Day 9 of learning",
  "Day 10 of learning",
  "Day 11 of learning",
];

/** Motion reels — upload to Blob: `Ishwarya_portfolio/videos/1.mp4` … `11.mp4` */
export const portfolioVideos: PortfolioVideo[] = Array.from(
  { length: VIDEO_COUNT },
  (_, i) => {
    const n = i + 1;
    return {
      id: `v-${n}`,
      title: videoTitles[i] ?? `Reel ${n}`,
      src: videoFile(n),
      poster: videoPosterFile(n),
    };
  },
);
