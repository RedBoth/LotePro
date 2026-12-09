import { deleteDoc, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { lotesCol } from "../../lib/firestore";
import { eliminarActividadesDe } from "../actividades/api";
import { eliminarRecordatoriosDe } from "../recordatorios/api";

export interface NuevoLote {
  nombre: string;
  hectareas?: number;
  cultivoActual?: string;
}

export function crearLote(uid: string, campoId: string, datos: NuevoLote) {
  return setDoc(doc(lotesCol(uid, campoId)), {
    ...datos,
    nombre: datos.nombre.trim(),
    createdAt: serverTimestamp(),
  });
}

export async function eliminarLote(uid: string, campoId: string, loteId: string) {
  await eliminarActividadesDe(uid, "loteId", loteId);
  await eliminarRecordatoriosDe(uid, "loteId", loteId);
  await deleteDoc(doc(db, "users", uid, "campos", campoId, "lotes", loteId));
}