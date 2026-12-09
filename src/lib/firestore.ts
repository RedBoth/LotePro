import { collection, type QueryDocumentSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export const camposCol = (uid: string) =>
  collection(db, "users", uid, "campos");

export const lotesCol = (uid: string, campoId: string) =>
  collection(db, "users", uid, "campos", campoId, "lotes");

export function withId<T>(snap: QueryDocumentSnapshot): T {
  return { id: snap.id, ...snap.data({ serverTimestamps: "estimate" }) } as T;
}