import { useEffect, useState } from "react";
import { limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { actividadesCol, withId } from "../../../lib/firestore";
import type { Actividad } from "../../../types";

export function useUltimasActividades(uid: string, cantidad = 10) {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(actividadesCol(uid), orderBy("fecha", "desc"), limit(cantidad));
    return onSnapshot(
      q,
      (snap) => {
        setActividades(snap.docs.map((d) => withId<Actividad>(d)));
        setLoading(false);
      },
      (err) => {
        console.error("Error leyendo actividades:", err);
        setLoading(false);
      },
    );
  }, [uid, cantidad]);

  return { actividades, loading };
}