import type { Metadata } from "next";
import Link from "next/link";
import RegieNav from "@/components/regie/RegieNav";
import "./regie.css";

export const metadata: Metadata = {
  title: "Régie – Démo | Thomas Vandecasteele",
  description:
    "Démo de Régie, application SaaS de gestion pour prestataires techniques d'événements : stock, équipes et lieux sur carte.",
};

export default function RegieLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="regie">
      <div className="demo-bar">
        <span>
          <strong>Mode démo</strong> · données fictives, remises à zéro chaque nuit
        </span>
        <Link href="/">← Retour au portfolio</Link>
      </div>
      <div className="regie-body">
        <aside className="regie-side">
          <Link href="/regie" className="regie-logo">
            Régie<span>.</span>
          </Link>
          <RegieNav />
        </aside>
        <main className="regie-main">{children}</main>
      </div>
    </div>
  );
}
