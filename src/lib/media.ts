/**
 * Media manifest for Vercel Blob under `Ishwarya_portfolio/`.
 *
 * Set in `.env` (see `.env.example`):
 *   NEXT_PUBLIC_MEDIA_CDN_PREFIX → base folder URL (no trailing slash)
 *   NEXT_PUBLIC_PROFILE_IMAGE_URL → full profile image URL
 *
 * Upload layout on Blob:
 *   Ishwarya_portfolio/Profile_Picture.png   (or use PROFILE env only)
 *   Ishwarya_portfolio/images/1.png | 1.jpg | 1.jpeg … 22 (any mix of formats)
 *   Ishwarya_portfolio/videos/1.mp4 … 11.mp4
 *   Ishwarya_portfolio/images/posters/1.png | 1.jpg … (optional thumbnails)
 */

const CDN = process.env.NEXT_PUBLIC_MEDIA_CDN_PREFIX?.replace(/\/$/, "") ?? "";

/** Tried in order until one loads (png → jpg → jpeg). */
export const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg"] as const;
export type ImageExtension = (typeof IMAGE_EXTENSIONS)[number];

function resolveUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return CDN ? `${CDN}${path}` : path;
}

function imageFile(n: number, ext: ImageExtension) {
  return resolveUrl(`/images/${n}.${ext}`);
}

/** All candidate URLs for a numbered poster (mixed formats on Blob). */
export function imageSrcCandidates(n: number): string[] {
  return IMAGE_EXTENSIONS.map((ext) => imageFile(n, ext));
}

function videoFile(n: number, ext = "mp4") {
  return resolveUrl(`/videos/${n}.${ext}`);
}

function videoPosterFile(n: number, ext: ImageExtension) {
  return resolveUrl(`/images/posters/${n}.${ext}`);
}

export function videoPosterCandidates(n: number): string[] {
  return IMAGE_EXTENSIONS.map((ext) => videoPosterFile(n, ext));
}

export type PortfolioImage = {
  id: string;
  /** First candidate; use `srcCandidates` with MultiFormatImage for fallbacks. */
  src: string;
  srcCandidates: string[];
  alt: string;
  title?: string;
  blurDataURL?: string;
};

export type PortfolioVideo = {
  id: string;
  src: string;
  poster?: string;
  posterCandidates: string[];
  title: string;
};

const IMAGE_COUNT = 22;
const VIDEO_COUNT = 11;

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAALCAABAAEBAREA/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAG/AP/Z";

/** Project posters — `images/1` … `22` as .png, .jpg, or .jpeg */
export const portfolioImages: PortfolioImage[] = Array.from(
  { length: IMAGE_COUNT },
  (_, i) => {
    const n = i + 1;
    const srcCandidates = imageSrcCandidates(n);
    return {
      id: `img-${n}`,
      src: srcCandidates[0],
      srcCandidates,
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
    const posterCandidates = videoPosterCandidates(n);
    return {
      id: `v-${n}`,
      title: videoTitles[i] ?? `Reel ${n}`,
      src: videoFile(n),
      poster: posterCandidates[0],
      posterCandidates,
    };
  },
);
