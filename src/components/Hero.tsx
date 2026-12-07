import Link from "next/link";
import { profile, stack } from "@/content/profile";

export default function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <p className="badge">
        <span className="dot" aria-hidden="true" />
        {profile.availability}
      </p>
      <h1 id="hero-title">
        Des applications web
        <br />
        qui tiennent la <span className="accent">scène</span>.
      </h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="actions">
        <Link href="/regie" className="btn btn-primary">
          Essayer la démo Régie →
        </Link>
        <a href={profile.cvUrl} className="btn btn-ghost" download>
          Télécharger mon CV
        </a>
      </div>
      <ul className="tags" aria-label="Technologies">
        {stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </section>
  );
}
