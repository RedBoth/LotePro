import { useEffect, useState } from "react";
import { onSnapshot, orderBy, query } from "firebase/firestore";
import { recordatoriosCol, withId } from "../../../lib/firestore";
import type { Recordatorio } from "../../../types";

export function useRecordatorios(uid: string) {
  const [pendientes, setPendientes] = useState<Recordatorio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(recordatoriosCol(uid), orderBy("fecha", "asc"));
    return onSnapshot(
      q,
      (snap) => {
        const todos = snap.docs.map((d) => withId<Recordatorio>(d));
        setPendientes(todos.filter((r) => !r.hecho));
        setLoading(false);
      },
      (err) => {
        console.error("Error leyendo recordatorios:", err);
        setLoading(false);
      },
    );
  }, [uid]);

  return { pendientes, loading };
}