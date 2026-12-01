import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/content/projects";
import Navbar from "@/components/navbar/navbar";
import { ProjectTemplate } from "@/components/sections/projects/project-template";
import { ProjectsBackground } from "@/components/sections/projects/projects-background";
import {
  ProjectBackLink,
  ProjectFloatingBackButton,
} from "@/components/sections/projects/project-back-link";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "プロジェクトが見つかりません | ManekiCat_29" };
  return {
    title: `${project.title} | ManekiCat_29`,
    description: project.description.en,
    openGraph: {
      title: project.title,
      description: project.description.en,
      type: "article",
      images: [{ url: project.repoImage, width: 1280, height: 800, alt: project.title }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description.en,
    image: `https://portfolio-manekicat29.vercel.app${project.repoImage}`,
    url: `https://portfolio-manekicat29.vercel.app/projects/${project.slug}`,
    creator: {
      "@type": "Person",
      name: "ManekiCat_29",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <Navbar />

      <section
        className={cn(
          "relative flex flex-col items-center justify-center overflow-clip bg-darkest",
          "max-lg:scroll-mt-[var(--navbar-height)]",
        )}
      >
        <div
          className={cn(
            "z-10 flex min-h-dvh max-w-[1500px] items-center justify-center px-8 py-16",
            "sm:px-12 sm:py-24 xl:py-36",
          )}
        >
          <div className="flex flex-col justify-center">
            <ProjectBackLink />
            <ProjectTemplate slug={slug} />
            <ProjectFloatingBackButton />
          </div>
        </div>

        <ProjectsBackground />
      </section>
    </main>
  );
}
