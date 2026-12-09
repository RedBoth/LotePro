import { formatearFecha } from "../../../lib/fechas";
import type { Campo } from "../../../types";
import { COLORES, ETIQUETAS } from "../../actividades/constants";
import { useUltimasActividades } from "../hooks/useUltimasActividades";

interface Props {
  uid: string;
  campos: Campo[];
  nombresLotes: Record<string, string>;
}

export function UltimasActividades({ uid, campos, nombresLotes }: Props) {
  const { actividades, loading } = useUltimasActividades(uid);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Últimas actividades</h2>

      {loading ? (
        <p className="text-slate-500">Cargando...</p>
      ) : actividades.length === 0 ? (
        <p className="text-slate-500">Todavía no cargaste actividades.</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {actividades.map((a) => {
            const lugar = [campos.find((c) => c.id === a.campoId)?.nombre, nombresLotes[a.loteId]]
              .filter(Boolean)
              .join(" · ");
            return (
              <li key={a.id} className="py-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${COLORES[a.tipo]}`}>
                    {ETIQUETAS[a.tipo]}
                  </span>
                  <span className="text-sm text-slate-500">{formatearFecha(a.fecha)}</span>
                </div>
                {lugar && <p className="text-sm font-medium">{lugar}</p>}
                {(a.insumo || a.dosis) && (
                  <p className="text-sm text-slate-600">
                    {a.insumo}
                    {a.dosis ? ` · ${a.dosis} ${a.unidad ?? ""}` : ""}
                  </p>
                )}
                {a.notas && <p className="line-clamp-2 text-sm text-slate-500">{a.notas}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}