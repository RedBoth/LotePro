import { useEffect, useState } from "react";
import { onSnapshot, orderBy, query } from "firebase/firestore";
import { camposCol, withId } from "../../../lib/firestore";
import type { Campo } from "../../../types";

export function useCampos(uid: string) {
  const [campos, setCampos] = useState<Campo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(camposCol(uid), orderBy("createdAt", "asc"));
    return onSnapshot(
      q,
      (snap) => {
        setCampos(snap.docs.map((d) => withId<Campo>(d)));
        setLoading(false);
      },
      (err) => {
        console.error("Error leyendo campos:", err);
        setLoading(false);
      },
    );
  }, [uid]);

  return { campos, loading };
}