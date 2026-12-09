import type { TipoActividad } from "../../types";

export const ETIQUETAS: Record<TipoActividad, string> = {
  siembra: "Siembra",
  fertilizacion: "Fertilización",
  pulverizacion: "Pulverización",
  cosecha: "Cosecha",
  nota: "Nota",
};

export const COLORES: Record<TipoActividad, string> = {
  siembra: "bg-lime-100 text-lime-800",
  fertilizacion: "bg-amber-100 text-amber-800",
  pulverizacion: "bg-sky-100 text-sky-800",
  cosecha: "bg-orange-100 text-orange-800",
  nota: "bg-slate-100 text-slate-700",
};

export const UNIDADES = ["kg/ha", "l/ha", "cc/ha", "g/ha", "kg", "l"];