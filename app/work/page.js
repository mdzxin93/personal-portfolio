import Image from "next/image";
import Link from "next/link";
import { engineeringProjects } from "./projects";

export const metadata = {
  title: "Selected Work — Projects & Case Studies | Mohammed Zain J",
  description:
    "Explore selected software, AI, automation, GIS, cloud storage and business workflow projects by Mohammed Zain J.",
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
    title: "Selected Work | Mohammed Zain J",
    description:
      "A collection of software products, prototypes and engineering case studies.",
    url: "https://mohammedzainj.vercel.app/work",
    siteName: "Mohammed Zain J — Portfolio",
  },
};

export default function WorkPage() {
  return (
    <main className="work-index">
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
