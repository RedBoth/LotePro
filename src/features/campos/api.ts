import { doc, getDocs, serverTimestamp, setDoc, writeBatch } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { camposCol, lotesCol } from "../../lib/firestore";

export function crearCampo(uid: string, nombre: string) {
  return setDoc(doc(camposCol(uid)), {
    nombre: nombre.trim(),
    createdAt: serverTimestamp(),
  });
}

export async function eliminarCampo(uid: string, campoId: string) {
  const lotes = await getDocs(lotesCol(uid, campoId));
  const batch = writeBatch(db);
  lotes.forEach((lote) => batch.delete(lote.ref));
  batch.delete(doc(db, "users", uid, "campos", campoId));
  await batch.commit();
}