import { timeline } from "@/content/profile";

export default function Journey() {
  return (
    <section className="container section journey" aria-labelledby="parcours-title">
      <div className="journey-intro">
        <h2 id="parcours-title" className="section-title">
          Parcours
        </h2>
        <p>
          Avant le code, j&apos;ai passé 5 ans dans la régie lumière et vidéo : gérer des projets,
          tenir des délais serrés et garder son calme quand le show commence. Je travaille
          encore comme ça.
        </p>
      </div>
      <ol className="timeline">
        {timeline.map((step) => (
          <li key={step.when}>
            <span className="when">{step.when}</span>
            <div>
              <span className="role">{step.role}</span>
              <span className="where">{step.where}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
