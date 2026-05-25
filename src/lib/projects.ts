/**
 * Project case-study manifest.
 *
 * Storage layout on Vercel Blob (under NEXT_PUBLIC_MEDIA_CDN_PREFIX):
 *
 *   projects/<Category Title>/<Project Title>/Mockups/{1..N}.{png|jpg|jpeg}
 *   projects/<Category Title>/<Project Title>/Finals/{1..N}.{png|jpg|jpeg}
 *
 * Cover thumbnail = Finals/1.{ext}.
 *
 * Folder names match these display titles exactly (spaces + Title Case);
 * URLs are url-encoded automatically by buildStorageUrl().
 *
 * Two distinct projects share the title "Jewellery Brand"; storage paths are
 * distinct because they live under different categories. Their site routes
 * disambiguate via category: /work/social-media/jewellery-brand vs
 * /work/website-banners/jewellery-brand.
 */

import { IMAGE_EXTENSIONS } from "@/lib/media";

const CDN = process.env.NEXT_PUBLIC_MEDIA_CDN_PREFIX?.replace(/\/$/, "") ?? "";

export const PROJECT_CATEGORIES = [
  "Business Cards",
  "Logo Design",
  "Social Media",
  "Website Banners",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type Project = {
  /** Stable unique id for React keys / lookups. */
  id: string;
  /** Display title shown in the UI. */
  title: string;
  /**
   * Override for the actual Blob folder path when it differs from `title`.
   * Use slashes for nested folders, e.g. "Corparate Event/Event 1".
   * Defaults to `title` (most projects use the same name in storage and UI).
   */
  storageFolder?: string;
  /** Optional teaser shown on case-study hero. */
  summary?: string;
  /** Display category; the storage folder is mapped via categoryStorageFolder. */
  category: ProjectCategory;
  mockupCount: number;
  finalCount: number;
  /** Bento sizing hint: lg = 2x2, md = 2x1, sm = 1x1. */
  span?: "sm" | "md" | "lg";
};

export const projects: Project[] = [
  // Business Cards ──────────────────────────────────────────────────────
  {
    id: "bc-beauty-parlour",
    title: "Beauty Parlour",
    category: "Business Cards",
    summary:
      "Identity essentials for a neighbourhood beauty studio—warm typography and tactile finishes.",
    mockupCount: 5,
    finalCount: 2,
    span: "lg",
  },
  {
    id: "bc-design-company",
    title: "Design Company",
    category: "Business Cards",
    summary:
      "A confident, geometry-led card system for a multidisciplinary design studio.",
    mockupCount: 3,
    finalCount: 2,
  },
  {
    id: "bc-puthugai-cabs",
    title: "Puthugai Cabs",
    category: "Business Cards",
    summary:
      "Clean, dependable card layout for a regional cab service—built for clarity.",
    mockupCount: 3,
    finalCount: 1,
  },

  // Logo Design ────────────────────────────────────────────────────────
  {
    id: "logo-brewly",
    title: "Brewly",
    category: "Logo Design",
    summary:
      "A custom wordmark and supporting marks for an independent specialty coffee brand.",
    mockupCount: 3,
    finalCount: 3,
    span: "md",
  },
  {
    id: "logo-zentro",
    title: "Zentro",
    category: "Logo Design",
    summary:
      "Modern, minimal monogram exploring balance, geometry, and quiet confidence.",
    mockupCount: 3,
    finalCount: 4,
    span: "md",
  },

  // Social Media ───────────────────────────────────────────────────────
  {
    id: "sm-corporate-event-1",
    title: "Corporate Event 1",
    storageFolder: "Corparate Event/Event 1",
    category: "Social Media",
    summary: "Promotional poster suite for a corporate event campaign.",
    mockupCount: 3,
    finalCount: 1,
  },
  {
    id: "sm-corporate-event-2",
    title: "Corporate Event 2",
    storageFolder: "Corparate Event/Event 2",
    category: "Social Media",
    summary: "Series two of the corporate event campaign—tighter type rhythm.",
    mockupCount: 3,
    finalCount: 1,
  },
  {
    id: "sm-corporate-event-3",
    title: "Corporate Event 3",
    storageFolder: "Corparate Event/Event 3",
    category: "Social Media",
    summary: "Final entry of the corporate event campaign trio.",
    mockupCount: 3,
    finalCount: 1,
  },
  {
    id: "sm-jewellery-brand",
    title: "Jewellery Brand",
    category: "Social Media",
    summary:
      "Refined feed posts highlighting craftsmanship and product detail for a jewellery label.",
    mockupCount: 2,
    finalCount: 1,
  },
  {
    id: "sm-kumari-pickle",
    title: "Kumari Pickles",
    category: "Social Media",
    summary:
      "Appetite-led poster work for a homemade pickle brand—warm palette, regional flavour.",
    mockupCount: 1,
    finalCount: 1,
  },
  {
    id: "sm-special-day",
    title: "Special Day",
    category: "Social Media",
    summary: "A standalone celebratory poster.",
    mockupCount: 0,
    finalCount: 1,
  },

  // Website Banners ────────────────────────────────────────────────────
  {
    id: "wb-headphone",
    title: "Headphone",
    category: "Website Banners",
    summary:
      "E-commerce banner pushing premium audio—sharp product photography meets type.",
    mockupCount: 3,
    finalCount: 1,
    span: "lg",
  },
  
  {
    id: "wb-earphone",
    title: "Earbuds",
    category: "Website Banners",
    summary: "Companion banner for the earphones launch—snappy and product-led.",
    mockupCount: 3,
    finalCount: 1,
  },
  {
    id: "wb-jewellery-brand",
    title: "Jewellery Brand",
    category: "Website Banners",
    summary: "A wide-format hero banner for the jewellery brand's homepage.",
    mockupCount: 3,
    finalCount: 1,
  },
  {
    id: "wb-watch",
    title: "Watch Banner",
    category: "Website Banners",
    summary: "Editorial-feeling banner for a watch retailer.",
    mockupCount: 3,
    finalCount: 1,
  },
];

// ─── Slug helpers ────────────────────────────────────────────────────────
/** kebab-case slug of any title; used in /work/[category]/[project] routes. */
export function toSlug(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categorySlug(category: ProjectCategory): string {
  return toSlug(category);
}

export function projectRoute(p: Project): string {
  return `/work/${categorySlug(p.category)}/${toSlug(p.title)}`;
}

// ─── Storage URL helpers ─────────────────────────────────────────────────
/**
 * Display category labels are nice and consistent ("Business Cards" plural);
 * the actual Blob folders use Iswarya's chosen casing/wording. Map between them.
 */
const categoryStorageFolder: Record<ProjectCategory, string> = {
  "Business Cards": "Business card",
  "Logo Design": "Logo Design",
  "Social Media": "Social media poster",
  "Website Banners": "Website Banner",
};

function buildStorageUrl(...segments: string[]): string {
  const path = segments.map((s) => encodeURIComponent(s)).join("/");
  const full = `/${path}`;
  return CDN ? `${CDN}${full}` : full;
}

/** Splits an optional slash-separated storage path into URL segments. */
function projectStorageSegments(p: Project): string[] {
  return (p.storageFolder ?? p.title).split("/").filter(Boolean);
}

function makeCandidates(
  p: Project,
  folder: "Mockups" | "finals",
  n: number,
): string[] {
  return IMAGE_EXTENSIONS.map((ext) =>
    buildStorageUrl(
      "projects",
      categoryStorageFolder[p.category],
      ...projectStorageSegments(p),
      folder,
      `${n}.${ext}`,
    ),
  );
}

export function projectMockupCandidates(p: Project, n: number): string[] {
  return makeCandidates(p, "Mockups", n);
}

export function projectFinalCandidates(p: Project, n: number): string[] {
  return makeCandidates(p, "finals", n);
}

/** Cover image candidates = finals/1.<ext> with png/jpg/jpeg fallback. */
export function projectCoverCandidates(p: Project): string[] {
  return projectFinalCandidates(p, 1);
}

// ─── Lookup helpers ──────────────────────────────────────────────────────
export function findProjectByRoute(
  catSlug: string,
  projectSlug: string,
): Project | undefined {
  return projects.find(
    (p) =>
      categorySlug(p.category) === catSlug && toSlug(p.title) === projectSlug,
  );
}

export function projectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category);
}

/** Returns previous & next project in the manifest order (loops at edges). */
export function projectNeighbours(p: Project): {
  prev: Project;
  next: Project;
} {
  const idx = projects.findIndex((x) => x.id === p.id);
  const len = projects.length;
  return {
    prev: projects[(idx - 1 + len) % len],
    next: projects[(idx + 1) % len],
  };
}
