import { doc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { borrarEnTandas, camposCol, lotesCol } from "../../lib/firestore";
import { eliminarActividadesDe } from "../actividades/api";
import { eliminarRecordatoriosDe } from "../recordatorios/api";

export function crearCampo(uid: string, nombre: string) {
  return setDoc(doc(camposCol(uid)), {
    nombre: nombre.trim(),
    createdAt: serverTimestamp(),
  });
}

export async function eliminarCampo(uid: string, campoId: string) {
  await eliminarActividadesDe(uid, "campoId", campoId);
  await eliminarRecordatoriosDe(uid, "campoId", campoId);
  const lotes = await getDocs(lotesCol(uid, campoId));
  await borrarEnTandas([
    ...lotes.docs.map((l) => l.ref),
    doc(db, "users", uid, "campos", campoId),
  ]);
}