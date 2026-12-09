import {
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { borrarEnTandas, recordatoriosCol } from "../../lib/firestore";
import type { DatosRecordatorio } from "../../types";

export function crearRecordatorio(uid: string, datos: DatosRecordatorio) {
  return setDoc(doc(recordatoriosCol(uid)), {
    ...datos,
    hecho: false,
    createdAt: serverTimestamp(),
  });
}

export function marcarHecho(uid: string, id: string, hecho: boolean) {
  return updateDoc(doc(db, "users", uid, "recordatorios", id), { hecho });
}

export function eliminarRecordatorio(uid: string, id: string) {
  return deleteDoc(doc(db, "users", uid, "recordatorios", id));
}

export async function eliminarRecordatoriosDe(
  uid: string,
  campo: "campoId" | "loteId",
  id: string,
) {
  const snap = await getDocs(query(recordatoriosCol(uid), where(campo, "==", id)));
  await borrarEnTandas(snap.docs.map((d) => d.ref));
}