export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

export function formatPercent(value: number) {
  return `${value.toFixed(2).replace(".", ",")}%`;
}

export function formatShare(value: number) {
  return `${(value * 100).toFixed(1).replace(".", ",")}%`;
}

export function maskDocument(doc: string) {
  const digits = String(doc).replace(/\D/g, "");
  if (!digits.length) return "Nao informado";
  if (digits.length === 11) return `${digits.slice(0, 3)}.***.***-${digits.slice(9)}`;
  if (digits.length === 14) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
  return "Nao informado";
}

export function kindFromDocument(doc: string): "PF" | "PJ" {
  const digits = String(doc).replace(/\D/g, "");
  return digits.length > 11 ? "PJ" : "PF";
}

export function riskLabel(level: "alto" | "medio" | "baixo") {
  if (level === "alto") return "Alto risco";
  if (level === "medio") return "Atencao";
  return "Sem alerta";
}
