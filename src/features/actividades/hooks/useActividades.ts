import { useEffect, useState } from "react";
import { onSnapshot, query, where } from "firebase/firestore";
import { actividadesCol, withId } from "../../../lib/firestore";
import type { Actividad } from "../../../types";

export function useActividades(uid: string, loteId: string) {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(actividadesCol(uid), where("loteId", "==", loteId));
    return onSnapshot(
      q,
      (snap) => {
        const lista = snap.docs.map((d) => withId<Actividad>(d));
        lista.sort((a, b) => b.fecha.toMillis() - a.fecha.toMillis());
        setActividades(lista);
        setLoading(false);
      },
      (err) => {
        console.error("Error leyendo actividades:", err);
        setLoading(false);
      },
    );
  }, [uid, loteId]);

  return { actividades, loading };
}