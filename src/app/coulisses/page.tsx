import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Coulisses | Thomas Vandecasteele",
};

export default function CoulissesPage() {
  return (
    <ComingSoon
      eyebrow="/coulisses"
      title="Les coulisses arrivent bientôt."
      text="Architecture, pipeline de déploiement, qualité mesurée et méthode de travail avec l'IA : cette page est en cours d'écriture."
    />
  );
}
