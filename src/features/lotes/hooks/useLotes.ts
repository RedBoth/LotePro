import { useEffect, useState } from "react";
import { onSnapshot, orderBy, query } from "firebase/firestore";
import { lotesCol, withId } from "../../../lib/firestore";
import type { Lote } from "../../../types";

export function useLotes(uid: string, campoId: string) {
  const [lotes, setLotes] = useState<Lote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(lotesCol(uid, campoId), orderBy("createdAt", "asc"));
    return onSnapshot(
      q,
      (snap) => {
        setLotes(snap.docs.map((d) => withId<Lote>(d)));
        setLoading(false);
      },
      (err) => {
        console.error("Error leyendo lotes:", err);
        setLoading(false);
      },
    );
  }, [uid, campoId]);

  return { lotes, loading };
}