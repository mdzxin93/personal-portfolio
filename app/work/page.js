import Image from "next/image";
import Link from "next/link";
import { engineeringProjects } from "./projects";

export const metadata = {
  title: "Full-Stack Developer Portfolio | Web, AI & Software Projects",
  description:
    "Explore full-stack web development, React and Next.js applications, AI automation, Python tools, GIS, cloud storage, and software engineering case studies by Mohammed Zain J.",
  keywords: [
    "Mohammed Zain J projects",
    "developer portfolio projects",
    "full-stack development case studies",
    "AI automation projects",
    "web application development",
    "software engineering portfolio",
  ],
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    title: "Full-Stack, Web & AI Development Projects | Mohammed Zain J",
    description:
      "Explore software products, full-stack applications, AI workflows, and engineering case studies built by Mohammed Zain J.",
    url: "https://mohammedzainj.vercel.app/work",
    siteName: "Mohammed Zain J",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack, Web & AI Development Projects | Mohammed Zain J",
    description:
      "Software products, full-stack applications, AI workflows, and engineering case studies.",
    images: ["/hero-section.webp"],
  },
};

function getWorkStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Selected Work — Mohammed Zain J",
    description: "A portfolio collection of full-stack web, AI, automation, GIS, cloud, and software development projects.",
    url: "https://mohammedzainj.vercel.app/work",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: engineeringProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: `https://mohammedzainj.vercel.app/work/${project.slug}`,
      })),
    },
  };
}

export default function WorkPage() {
  return (
    <main className="work-index">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getWorkStructuredData()).replace(/</g, "\\u003c") }}
      />
      <nav className="work-index__crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><span>Selected work</span>
      </nav>

      <header className="work-index__hero">
        <span className="work-index__eyebrow">PORTFOLIO / 2026</span>
        <h1>Selected <span>work.</span></h1>
        <p>
          Products, prototypes and practical experiments shaped around real
          workflows — from AI-assisted creation to business systems and
          geospatial tools.
        </p>
        <div className="work-index__count"><strong>{engineeringProjects.length.toString().padStart(2, "0")}</strong><span>PROJECTS<br />& CASE STUDIES</span></div>
      </header>

      <section className="work-index__grid" aria-label="Project case studies">
        {engineeringProjects.map((project, index) => (
          <article className="work-card" key={project.slug}>
            <Link className="work-card__link" href={`/work/${project.slug}`} aria-label={`View ${project.name} case study`}>
              <div className="work-card__visual">
                <Image
                  src={project.image || "/images/projects/personalportfolio.jpg"}
                  alt={`${project.name} project preview`}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 42vw"
                  quality={82}
                />
                <span className="work-card__number">{String(index + 1).padStart(2, "0")}</span>
                <span className="work-card__open" aria-hidden="true">↗</span>
              </div>
              <div className="work-card__details">
                <div>
                  <span className="work-card__category">{project.category}</span>
                  <h2>{project.name}</h2>
                </div>
                <p>{project.summary}</p>
                <span className="work-card__cta">EXPLORE CASE STUDY <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <footer className="work-index__footer">
        <span>HAVE A PROJECT IN MIND?</span>
        <Link href="/#contact-section">Let&apos;s build something meaningful <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
