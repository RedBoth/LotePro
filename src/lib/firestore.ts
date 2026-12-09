import {
  collection,
  writeBatch,
  type DocumentReference,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export const camposCol = (uid: string) =>
  collection(db, "users", uid, "campos");

export const lotesCol = (uid: string, campoId: string) =>
  collection(db, "users", uid, "campos", campoId, "lotes");

export const actividadesCol = (uid: string) =>
  collection(db, "users", uid, "actividades");

export function withId<T>(snap: QueryDocumentSnapshot): T {
  return { id: snap.id, ...snap.data({ serverTimestamps: "estimate" }) } as T;
}

export async function borrarEnTandas(refs: DocumentReference[]) {
  for (let i = 0; i < refs.length; i += 400) {
    const batch = writeBatch(db);
    refs.slice(i, i + 400).forEach((ref) => batch.delete(ref));
    await batch.commit();
  }
}

export const recordatoriosCol = (uid: string) =>
  collection(db, "users", uid, "recordatorios");