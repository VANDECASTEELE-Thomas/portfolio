import Link from "next/link";
import { regieModules } from "@/content/profile";

export default function RegieTeaser() {
  return (
    <section className="container" aria-labelledby="regie-title">
      <div className="teaser">
        <div className="teaser-text">
          <p className="eyebrow">Projet personnel · Démo en ligne</p>
          <h2 id="regie-title">Régie, l&apos;outil qui m&apos;aurait manqué pendant 5 ans</h2>
          <p>
            Une application SaaS pour les prestataires techniques d&apos;événements : stock de
            matériel, planning des techniciens et lieux sur carte, réunis dans une fiche
            événement.
          </p>
          <Link href="/regie" className="btn btn-primary">
            Ouvrir la démo, sans inscription →
          </Link>
        </div>
        <ul className="modules" aria-label="Modules de Régie">
          {regieModules.map((module) => (
            <li key={module.number}>
              <span className="num" aria-hidden="true">
                {module.number}
              </span>
              <span className="title">{module.title}</span>
              <span className="desc">{module.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
