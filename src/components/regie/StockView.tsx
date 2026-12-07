import type { StockRow } from "@/lib/regie/types";

export default function StockView({ rows, day }: { rows: StockRow[]; day: string }) {
  return (
    <>
      <div className="page-head">
        <div>
          <p className="crumb">Matériel</p>
          <h1>Stock et disponibilités</h1>
        </div>
        <form className="date-form" method="get">
          <label htmlFor="date">Disponibilités le</label>
          <input id="date" name="date" type="date" defaultValue={day} />
          <button type="submit" className="btn-r">
            Afficher
          </button>
        </form>
      </div>

      <section className="panel" aria-labelledby="stock-title">
        <div className="panel-head">
          <h2 id="stock-title">Parc de matériel</h2>
          <span className="subtle">{rows.length} références</span>
        </div>
        <div className="table-wrap panel-pad">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Article</th>
                <th scope="col">Catégorie</th>
                <th scope="col">En stock</th>
                <th scope="col">Réservé ce jour</th>
                <th scope="col">Disponible</th>
                <th scope="col">Occupation</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const available = row.total - row.reserved;
                const ratio = Math.min(100, Math.round((row.reserved / row.total) * 100));
                return (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.name}</strong>
                    </td>
                    <td className="subtle">{row.category}</td>
                    <td className="num">{row.total}</td>
                    <td className="num">{row.reserved}</td>
                    <td className={`num ${available < 0 ? "stock-missing" : "stock-ok"}`}>
                      {available < 0 ? `${-available} manquant${-available > 1 ? "s" : ""}` : available}
                    </td>
                    <td>
                      <div
                        className="bar"
                        role="img"
                        aria-label={`Occupation : ${ratio} %`}
                      >
                        <span style={{ width: `${ratio}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
