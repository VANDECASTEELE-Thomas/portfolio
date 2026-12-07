import Link from "next/link";
import Header from "@/components/Header";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
};

export default function ComingSoon({ eyebrow, title, text }: Props) {
  return (
    <>
      <Header />
      <main className="container soon">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-intro">{text}</p>
        <Link href="/" className="btn btn-ghost">
          ← Retour à l&apos;accueil
        </Link>
      </main>
    </>
  );
}
