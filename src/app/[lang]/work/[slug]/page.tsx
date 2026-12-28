import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { CaseStudyView } from "@/components/CaseStudyView";
import { SITE } from "@/data/site";
import {
  buildAlternates,
  isLocale,
  localePath,
  DEFAULT_LOCALE,
  LOCALES,
} from "@/lib/i18n";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    PROJECTS.map((project) => ({ lang, slug: project.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const isAr = locale === "ar";
  const project = getProjectBySlug(slug);
  if (!project) return { title: isAr ? "المشروع غير موجود" : "Project Not Found" };
  const description = isAr ? project.summaryAr : project.summary;

  return {
    title: project.title,
    description,
    alternates: buildAlternates(locale, `/work/${project.slug}`),
    openGraph: {
      title: `${project.title} — SCARAB TEC`,
      description,
      url: localePath(locale, `/work/${project.slug}`),
      images: [
        {
          url: project.image,
          alt: `${project.title} — ${isAr ? project.disciplineAr : project.discipline}`,
        },
      ],
    },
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
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const isAr = locale === "ar";
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isAr ? "الرئيسية" : "Home",
            item: `${SITE.url}${localePath(locale, "/")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isAr ? "أعمالنا" : "Portfolio",
            item: `${SITE.url}${localePath(locale, "/work")}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE.url}${localePath(locale, `/work/${project.slug}`)}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: isAr ? project.summaryAr : project.summary,
        url: `${SITE.url}${localePath(locale, `/work/${project.slug}`)}`,
        image: `${SITE.url}${project.image}`,
        dateCreated: project.year,
        inLanguage: locale,
        creator: { "@id": `${SITE.url}/#organization` },
        keywords: project.tech.join(", "),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyView project={project} nextProject={nextProject} />
    </>
  );
}
