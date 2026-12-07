import Image from "next/image";
import { projects } from "@/content/profile";

export default function Projects() {
  return (
    <section id="projets" className="container section" aria-labelledby="projets-title">
      <div className="section-head">
        <h2 id="projets-title" className="section-title">
          Projets clients
        </h2>
        <p className="muted">Sélection 2024 – 2026</p>
      </div>
      <div className="grid-projects">
        {projects.map((project) => (
          <article key={project.name} className="card">
            <div className="card-media">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`Capture du projet ${project.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                />
              ) : (
                <span>[Capture du projet {project.name}]</span>
              )}
            </div>
            <div className="card-body">
              <p className="eyebrow">{project.kind}</p>
              <h3>{project.name}</h3>
              <p className="desc">{project.description}</p>
              <p className="stack">{project.stack}</p>
              {project.href && (
                <a href={project.href} className="card-link" target="_blank" rel="noreferrer">
                  Voir le projet →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
