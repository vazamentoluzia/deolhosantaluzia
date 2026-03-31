interface Props {
  query: string;
  setQuery: (value: string) => void;
  kind: string;
  setKind: (value: string) => void;
  scope: string;
  setScope: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export function FiltersBar({
  query,
  setQuery,
  kind,
  setKind,
  scope,
  setScope,
  sortBy,
  setSortBy
}: Props) {
  return (
    <div className="filters">
      <input
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar por nome, documento ou alerta"
      />

      <div className="button-group">
        <button className={`button ${kind === "todos" ? "active" : ""}`} onClick={() => setKind("todos")}>Todos</button>
        <button className={`button ${kind === "PF" ? "active" : ""}`} onClick={() => setKind("PF")}>PF</button>
        <button className={`button ${kind === "PJ" ? "active" : ""}`} onClick={() => setKind("PJ")}>PJ</button>
      </div>

      <div className="button-group">
        <button className={`button ${scope === "todos" ? "active" : ""}`} onClick={() => setScope("todos")}>Tudo</button>
        <button className={`button ${scope === "suspeitos" ? "active" : ""}`} onClick={() => setScope("suspeitos")}>Suspeitos</button>
        <button className={`button ${scope === "limpos" ? "active" : ""}`} onClick={() => setScope("limpos")}>Sem alerta</button>
      </div>

      <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="total">Ordenar por valor</option>
        <option value="quantidade">Ordenar por quantidade</option>
        <option value="nome">Ordenar por nome</option>
        <option value="risco">Ordenar por risco</option>
      </select>
    </div>
  );
}
