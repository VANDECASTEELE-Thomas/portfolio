import Link from "next/link";
import { profile } from "@/content/profile";

export default function Header() {
  return (
    <header className="container header">
      <Link href="/" className="logo" aria-label="Accueil">
        {profile.shortName}
        <span className="accent">.</span>dev
      </Link>
      <nav className="nav" aria-label="Navigation principale">
        <Link href="/#projets">Projets</Link>
        <Link href="/regie">Démo Régie</Link>
        <Link href="/coulisses">Coulisses</Link>
        <Link href="/#contact" className="btn btn-primary">
          Me contacter
        </Link>
      </nav>
    </header>
  );
}
