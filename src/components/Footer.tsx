import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer id="contact" className="container footer">
      <div>
        <h2>
          Un projet, un poste ?
          <br />
          <span className="accent">Parlons-en.</span>
        </h2>
        <a href={`mailto:${profile.email}`} className="footer-mail">
          {profile.email}
        </a>
      </div>
      <nav className="footer-links" aria-label="Liens externes">
        {profile.links.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        ))}
        <a href={profile.cvUrl} download>
          CV (PDF)
        </a>
      </nav>
    </footer>
  );
}
