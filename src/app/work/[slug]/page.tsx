import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found — SCARAB TEC" };
  return {
    title: `${project.title} — SCARAB TEC`,
    description: project.summary,
  };
}

export default function CaseStudyPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center pt-[64px] text-[13px] uppercase tracking-[0.26em] text-white/45">
          Loading project...
        </div>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
