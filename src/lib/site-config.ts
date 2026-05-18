/** Portfolio content — Iswarya */

const legacyProfile = process.env.NEXT_PUBLIC_PROFILE_IMAGE_URL?.trim();
const heroProfileFromEnv = process.env.NEXT_PUBLIC_HERO_PROFILE_IMAGE_URL?.trim();
const aboutProfileFromEnv = process.env.NEXT_PUBLIC_ABOUT_PROFILE_IMAGE_URL?.trim();

const localHeroFallback = "/profile/hero.jpg";
const localAboutFallback = "/profile/about.jpg";

function pickProfile(
  specific: string | undefined,
  fallback: string,
): string {
  if (specific && specific.length > 0) return specific;
  if (legacyProfile && legacyProfile.length > 0) return legacyProfile;
  return fallback;
}

export const siteConfig = {
  name: "Iswarya",
  /** Hero subtitle line */
  roleTitle: "Graphic Designer · Brand Designer",
  /** Short punchy hero supporting line */
  tagline: "Brand identities that feel clear, trustworthy, and human.",
  /** One sentence under hero */
  heroLead:
    "Design is not only what people see—it’s what they feel. I blend strategy, storytelling, and visuals so brands connect deeper.",
  publicEmail: "riyaiswarya028@gmail.com",
  whatsapp: {
    label: "WhatsApp",
    href: "https://wa.me/919080669674",
    display: "+91 90806 69674",
  },
  /** Home / hero portrait — set NEXT_PUBLIC_HERO_PROFILE_IMAGE_URL on Blob */
  heroProfileImage: pickProfile(heroProfileFromEnv, localHeroFallback),
  /** About section portrait — set NEXT_PUBLIC_ABOUT_PROFILE_IMAGE_URL on Blob */
  aboutProfileImage: pickProfile(aboutProfileFromEnv, localAboutFallback),
  bioParagraphs: [
    "I’m a graphic designer who believes that design is not just what people see, but what they feel.",
    "I’m particularly interested in building brand identities that communicate clearly, build trust, and connect with people on a deeper level. My approach combines strategy, storytelling, and visual design to create meaningful and purposeful brand experiences.",
    "Through projects like UyirRide, I explore how design can go beyond aesthetics to solve real-world problems and create a sense of safety, care, and human connection.",
    "I’m continuously learning and growing as a designer, with the goal of becoming a brand-focused designer who creates impactful and human-centered work.",
  ],
  education: {
    period: "2019 – 2022",
    school: "Manonmaniam Sundaranar University",
    degree: "Bachelor of Computer Application",
    location: "Kanyakumari, Tamil Nadu",
  },
  experience: {
    period: "Apr 2025 – Mar 2026",
    company: "Iqtechway",
    role: "Graphic Designer",
    location: "Coimbatore, Tamil Nadu",
  },
  servicesIntro:
    "Specialized services tailored to elevate your brand—with clarity, consistency, and craft.",
  services: [
    {
      title: "Social media design",
      description:
        "Clean, engaging posts that help businesses attract attention, promote offers, and connect with their audience.",
      icon: "🎨",
    },
    {
      title: "Ad & promotion design",
      description:
        "High-impact promotional creative that highlights offers and nudges customers to take action.",
      icon: "📣",
    },
    {
      title: "Brand styling",
      description:
        "A consistent visual language—colors, typography, and layouts—so brands stay recognizable everywhere.",
      icon: "✨",
    },
    {
      title: "Business design",
      description:
        "Tailored design for local businesses—restaurants, gyms, salons—to showcase services with confidence.",
      icon: "💼",
    },
    {
      title: "Visual content design",
      description:
        "Icons, simple graphics, and layout rhythm that make storytelling feel more alive.",
      icon: "📄",
    },
    {
      title: "Content strategy (basic)",
      description:
        "Lightweight post ideas and direction to improve consistency and engagement.",
      icon: "📚",
    },
  ] as const,
  stats: [
    { value: "50+", label: "Projects" },
    { value: "20+", label: "Clients" },
    { value: "8+", label: "Disciplines" },
    { value: "1 yr", label: "Experience" },
  ] as const,
  workCategories: [
    { title: "Logo folio", href: "#still", hint: "Marks & lockups" },
    {
      title: "Marketing & social media",
      href: "#still",
      hint: "Campaigns & feeds",
    },
    { title: "Brand applications", href: "#still", hint: "Guidelines & rollout" },
    { title: "Digital design", href: "#motion", hint: "Motion & screens" },
    { title: "Branding", href: "#still", hint: "Systems & story" },
  ] as const,
  tools: [
    "Photoshop",
    "Illustrator",
    "InDesign",
    "Premiere Pro",
    "After Effects",
    "Canva",
    "Figma",
  ],
  languages: ["Tamil", "English"],
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "LinkedIn", href: "https://linkedin.com/in/" },
  ] as const,
};

export type SiteConfig = typeof siteConfig;
