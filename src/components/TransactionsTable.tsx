import { PaymentRow } from "../types";
import { formatCurrency, formatShare, maskDocument, riskLabel } from "../utils/format";

export function TransactionsTable({ filtered }: { filtered: PaymentRow[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Contraparte</th>
            <th>Documento</th>
            <th>Tipo</th>
            <th>Qtd. lancamentos</th>
            <th>Total</th>
            <th>Participacao</th>
            <th>Leitura investigativa</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={`${item.document}-${item.name}`} className={`row-${item.riskLevel}`}>
              <td className="table-primary">{item.name}</td>
              <td className="muted">{maskDocument(item.document)}</td>
              <td>{item.type}</td>
              <td className="muted">{item.count}</td>
              <td className="table-amount">{formatCurrency(item.total)}</td>
              <td className="muted">{formatShare(item.share)}</td>
              <td>
                <div className="alert-cell">
                  <span className={`risk-chip risk-${item.riskLevel}`}>{riskLabel(item.riskLevel)}</span>
                  <div className="alert-title">{item.alerts[0]?.title ?? "Sem alerta final identificado"}</div>
                  <div className="alert-detail">
                    {item.alerts[0]?.detail ?? "Nao apareceu nos achados finais destacados na base documental."}
                  </div>
                </div>
              </td>
            </tr>
          ))}
          {!filtered.length ? (
            <tr>
              <td colSpan={7} className="empty-state">
                Nenhuma contraparte encontrada para o filtro atual.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
