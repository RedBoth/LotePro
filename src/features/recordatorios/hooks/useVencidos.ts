import { useEffect, useState } from "react";
import { onSnapshot, query, where } from "firebase/firestore";
import { recordatoriosCol } from "../../../lib/firestore";

export function useVencidos(uid: string): number {
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    const q = query(recordatoriosCol(uid), where("hecho", "==", false));
    return onSnapshot(q, (snap) => {
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      const n = snap.docs.filter((d) => d.data().fecha.toDate() < hoy).length;
      setCantidad(n);
    });
  }, [uid]);

  return cantidad;
}