import { useEffect, useState } from "react";
import { getDocs } from "firebase/firestore";
import { lotesCol } from "../../../lib/firestore";

export function useNombresLotes(uid: string, campoIds: string[]) {
  const [nombres, setNombres] = useState<Record<string, string>>({});
  const clave = campoIds.join(",");

  useEffect(() => {
    let cancelado = false;
    const ids = clave ? clave.split(",") : [];

    Promise.all(ids.map((id) => getDocs(lotesCol(uid, id))))
      .then((snaps) => {
        if (cancelado) return;
        const resultado: Record<string, string> = {};
        snaps.forEach((snap) =>
          snap.forEach((d) => {
            resultado[d.id] = d.data().nombre as string;
          }),
        );
        setNombres(resultado);
      })
      .catch((err) => console.error("Error leyendo lotes:", err));

    return () => {
      cancelado = true;
    };
  }, [uid, clave]);

  return nombres;
}