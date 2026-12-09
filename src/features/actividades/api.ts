import {
  deleteDoc,
  deleteField,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { actividadesCol, borrarEnTandas } from "../../lib/firestore";
import type { DatosActividad } from "../../types";

export function crearActividad(
  uid: string,
  campoId: string,
  loteId: string,
  datos: DatosActividad,
) {
  return setDoc(doc(actividadesCol(uid)), {
    ...datos,
    campoId,
    loteId,
    createdAt: serverTimestamp(),
  });
}

export function actualizarActividad(uid: string, id: string, datos: DatosActividad) {
  const cambios = Object.fromEntries(
    Object.entries(datos).map(([k, v]) => [k, v === undefined ? deleteField() : v]),
  );
  return updateDoc(doc(db, "users", uid, "actividades", id), cambios);
}

export function eliminarActividad(uid: string, id: string) {
  return deleteDoc(doc(db, "users", uid, "actividades", id));
}

export async function eliminarActividadesDe(
  uid: string,
  campo: "campoId" | "loteId",
  id: string,
) {
  const snap = await getDocs(query(actividadesCol(uid), where(campo, "==", id)));
  await borrarEnTandas(snap.docs.map((d) => d.ref));
}