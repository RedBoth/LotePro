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