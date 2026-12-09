import type { Timestamp } from "firebase/firestore";

export interface Campo {
  id: string;
  nombre: string;
  ubicacion?: string;
  createdAt: Timestamp;
}

export interface Lote {
  id: string;
  nombre: string;
  hectareas?: number;
  cultivoActual?: string;
  createdAt: Timestamp;
}

export const TIPOS_ACTIVIDAD = [
  "siembra",
  "fertilizacion",
  "pulverizacion",
  "cosecha",
  "nota",
] as const;

export type TipoActividad = (typeof TIPOS_ACTIVIDAD)[number];

export interface Actividad {
  id: string;
  campoId: string;
  loteId: string;
  tipo: TipoActividad;
  fecha: Timestamp;
  insumo?: string;
  dosis?: number;
  unidad?: string;
  notas?: string;
  createdAt: Timestamp;
}

export type DatosActividad = Omit<Actividad, "id" | "campoId" | "loteId" | "createdAt">;

export interface Recordatorio {
  id: string;
  titulo: string;
  fecha: Timestamp;
  hecho: boolean;
  campoId?: string;
  loteId?: string;
  nota?: string;
  createdAt: Timestamp;
}

export type DatosRecordatorio = Omit<Recordatorio, "id" | "hecho" | "createdAt">;
export type RecordatorioDeActividad = Pick<Recordatorio, "titulo" | "fecha">;