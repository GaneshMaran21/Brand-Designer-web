import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/case-study";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  categorySlug,
  findProjectByRoute,
  projects,
  toSlug,
} from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

type RouteParams = { category: string; project: string };

export function generateStaticParams(): RouteParams[] {
  return projects.map((p) => ({
    category: categorySlug(p.category),
    project: toSlug(p.title),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { category, project } = await params;
  const found = findProjectByRoute(category, project);
  if (!found) return { title: "Case study not found" };
  const title = `${found.title} · ${found.category}`;
  return {
    title,
    description:
      found.summary ??
      `${found.title} — case study by ${siteConfig.name}, ${found.category.toLowerCase()}.`,
    openGraph: {
      title: `${title} · ${siteConfig.name}`,
      description: found.summary ?? siteConfig.tagline,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { category, project } = await params;
  const found = findProjectByRoute(category, project);
  if (!found) notFound();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <CaseStudy project={found} />
      </main>
      <SiteFooter />
    </>
  );
}
