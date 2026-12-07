"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/regie", label: "Tableau de bord" },
  { href: "/regie/materiel", label: "Matériel" },
  { href: "/regie/equipes", label: "Équipes" },
];

export default function RegieNav() {
  const pathname = usePathname();
  return (
    <nav className="regie-nav" aria-label="Navigation de Régie">
      {LINKS.map((link) => {
        const active =
          link.href === "/regie"
            ? pathname === "/regie" || pathname.startsWith("/regie/evenements")
            : pathname.startsWith(link.href);
        return (
          <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
