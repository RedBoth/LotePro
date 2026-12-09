import { Timestamp } from "firebase/firestore";

const pad = (n: number) => String(n).padStart(2, "0");

function aInputFecha(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const hoyInput = () => aInputFecha(new Date());

export function inputATimestamp(valor: string) {
  const [y, m, d] = valor.split("-").map(Number);
  return Timestamp.fromDate(new Date(y, m - 1, d, 12));
}

export const timestampAInput = (t: Timestamp) => aInputFecha(t.toDate());

export const formatearFecha = (t: Timestamp) =>
  t.toDate().toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

export function diasDesdeHoyInput(dias: number) {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return aInputFecha(d);
}

export function diasHasta(t: Timestamp) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const f = t.toDate();
  f.setHours(0, 0, 0, 0);
  return Math.round((f.getTime() - hoy.getTime()) / 86_400_000);
}

export function etiquetaRelativa(t: Timestamp) {
  const d = diasHasta(t);
  if (d === 0) return "Hoy";
  if (d === 1) return "Mañana";
  if (d === -1) return "Ayer";
  return d > 0 ? `En ${d} días` : `Hace ${-d} días`;
}