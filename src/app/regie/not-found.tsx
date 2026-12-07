import Link from "next/link";

export default function RegieNotFound() {
  return (
    <div className="panel empty">
      <p>Cet événement n&apos;existe pas, ou la démo a été remise à zéro.</p>
      <p style={{ marginTop: 12 }}>
        <Link href="/regie">← Retour au tableau de bord</Link>
      </p>
    </div>
  );
}
