import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { aiMethod, architecture, choices, lighthouse, nextSteps, pipeline } from "@/content/coulisses";
import { profile } from "@/content/profile";
import "./coulisses.css";

export const metadata: Metadata = {
  title: "Coulisses | Thomas Vandecasteele",
  description:
    "Comment ce portfolio et la démo Régie sont construits : architecture, choix techniques, calcul de disponibilité, CI/CD et méthode de travail avec l'IA.",
};

const AVAILABILITY_CODE = `// Stock déjà pris par les autres événements de la même période
export function reservedElsewhere(line, allLines) {
  return allLines
    .filter(
      (other) =>
        other.equipmentId === line.equipmentId &&
        other.eventId !== line.eventId &&
        overlaps(other, line),
    )
    .reduce((sum, other) => sum + other.quantity, 0);
}`;

export default function CoulissesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="container cl-hero" aria-labelledby="cl-title">
          <p className="cl-mono accent">/coulisses</p>
          <h1 id="cl-title">Ce que vous ne voyez pas d&apos;habitude.</h1>
          <p className="hero-intro">
            L&apos;architecture, les choix techniques, le calcul au cœur de la démo Régie, le
            pipeline de déploiement et ma façon de travailler avec l&apos;IA. Tout le code est public.
          </p>
          <a href={profile.repoUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
            Voir le code sur GitHub →
          </a>
        </section>

        <section className="container cl-section" aria-labelledby="cl-archi">
          <h2 id="cl-archi" className="cl-title">
            Architecture
          </h2>
          <ol className="cl-flow">
            {architecture.map((block) => (
              <li key={block.name}>
                <span className="cl-mono accent">{block.layer}</span>
                <strong>{block.name}</strong>
                <span>{block.description}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="container cl-section cl-split" aria-labelledby="cl-calc">
          <div className="cl-split-text">
            <h2 id="cl-calc" className="cl-title">
              Le calcul qui compte
            </h2>
            <p>
              Dans la démo Régie, chaque ligne de matériel réservée affiche le stock réellement
              disponible. On part de la quantité possédée, puis on retire ce que prennent les autres
              événements qui ont lieu en même temps.
            </p>
            <p>
              Les données de démo contiennent volontairement un conflit : un festival et une
              conférence le même jour demandent 12 lyres, pour 10 en stock. L&apos;application le
              signale et indique combien il faut en louer.
            </p>
            <Link href="/regie/evenements/1" className="card-link">
              Voir le conflit dans la démo →
            </Link>
          </div>
          <pre className="cl-code" aria-label="Extrait du code de calcul de disponibilité">
            <code>{AVAILABILITY_CODE}</code>
          </pre>
        </section>

        <section className="container cl-section" aria-labelledby="cl-choices">
          <h2 id="cl-choices" className="cl-title">
            Choix techniques
          </h2>
          <div className="cl-table-wrap">
            <table className="cl-table">
              <thead>
                <tr>
                  <th scope="col">Choix</th>
                  <th scope="col">Pourquoi</th>
                </tr>
              </thead>
              <tbody>
                {choices.map((row) => (
                  <tr key={row.choice}>
                    <th scope="row">{row.choice}</th>
                    <td>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="container cl-section" aria-labelledby="cl-pipeline">
          <h2 id="cl-pipeline" className="cl-title">
            Du code à la production
          </h2>
          <ol className="cl-pipeline">
            {pipeline.map((stage, index) => (
              <li key={stage.step}>
                <span className="cl-mono accent">{String(index + 1).padStart(2, "0")}</span>
                <strong>{stage.step}</strong>
                <span>{stage.detail}</span>
              </li>
            ))}
          </ol>
        </section>

        {lighthouse && (
          <section className="container cl-section" aria-labelledby="cl-quality">
            <h2 id="cl-quality" className="cl-title">
              Qualité mesurée
            </h2>
            <ul className="cl-scores">
              {lighthouse.map((item) => (
                <li key={item.label}>
                  <span className="cl-score">{item.score}</span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <p className="muted">Scores Lighthouse mesurés sur le site en ligne.</p>
          </section>
        )}

        <section className="container cl-section" aria-labelledby="cl-ai">
          <h2 id="cl-ai" className="cl-title">
            Comment je travaille avec Claude Code
          </h2>
          <ol className="cl-steps">
            {aiMethod.map((step, index) => (
              <li key={step.title}>
                <span className="cl-mono accent">{String(index + 1).padStart(2, "0")}</span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="container cl-section" aria-labelledby="cl-next">
          <h2 id="cl-next" className="cl-title">
            Et ensuite
          </h2>
          <p className="muted cl-lead">
            Régie est une démo, pas un produit fini. Voici ce que j&apos;ajouterais en priorité :
          </p>
          <ul className="cl-next">
            {nextSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
