import { togglePrepared } from "@/lib/regie/actions";
import type { GearLine } from "@/lib/regie/types";

type Props = { eventId: number; gear: GearLine[] };

export default function GearPanel({ eventId, gear }: Props) {
  const prepared = gear.filter((line) => line.prepared).length;
  return (
    <section className="panel" aria-labelledby="gear-title">
      <div className="panel-head">
        <h2 id="gear-title">Matériel réservé</h2>
        <span className="subtle">
          {prepared} / {gear.length} lignes préparées · cliquez pour cocher
        </span>
      </div>
      <div className="table-wrap panel-pad">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Article</th>
              <th scope="col">Catégorie</th>
              <th scope="col">Quantité</th>
              <th scope="col">Disponible sur la période</th>
              <th scope="col">Préparation</th>
            </tr>
          </thead>
          <tbody>
            {gear.map((line) => (
              <tr key={line.id}>
                <td>
                  <strong>{line.name}</strong>
                </td>
                <td className="subtle">{line.category}</td>
                <td className="num">{line.quantity}</td>
                <td className={`num ${line.missing > 0 ? "stock-missing" : "stock-ok"}`}>
                  {line.available}
                  {line.missing > 0 ? ` · ${line.missing} à louer` : ""}
                </td>
                <td>
                  <form action={togglePrepared.bind(null, line.id, eventId)}>
                    <button
                      type="submit"
                      className={`btn-r${line.prepared ? " on" : ""}`}
                      aria-pressed={line.prepared}
                    >
                      {line.prepared ? "Préparé ✓" : "À préparer"}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
