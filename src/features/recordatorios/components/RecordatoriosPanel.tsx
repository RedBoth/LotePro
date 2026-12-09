import { useState } from "react";
import { diasHasta, etiquetaRelativa, formatearFecha } from "../../../lib/fechas";
import type { Campo, DatosRecordatorio, Recordatorio } from "../../../types";
import { crearRecordatorio, eliminarRecordatorio, marcarHecho } from "../api";
import { useRecordatorios } from "../hooks/useRecordatorios";
import { RecordatorioForm } from "./RecordatorioForm";

interface ListaProps {
  titulo: string;
  items: Recordatorio[];
  vencidos?: boolean;
  lugarDe: (r: Recordatorio) => string;
  onHecho: (r: Recordatorio) => void;
  onEliminar: (r: Recordatorio) => void;
}

function Lista({ titulo, items, vencidos, lugarDe, onHecho, onEliminar }: ListaProps) {
  if (items.length === 0) return null;
  return (
    <div className="mb-4">
      <h3 className={`mb-1 text-sm font-semibold uppercase tracking-wide ${vencidos ? "text-red-600" : "text-slate-500"}`}>
        {titulo}
      </h3>
      <ul className="divide-y divide-slate-100">
        {items.map((r) => (
          <li key={r.id} className="flex items-start gap-3 py-3">
            <button
              onClick={() => onHecho(r)}
              aria-label="Marcar como hecho"
              title="Marcar como hecho"
              className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-primary hover:bg-green-100"
            />
            <div className="flex-1">
              <p className="font-medium">{r.titulo}</p>
              <p className={`text-sm ${vencidos ? "text-red-600" : "text-slate-500"}`}>
                {etiquetaRelativa(r.fecha)} · {formatearFecha(r.fecha)}
              </p>
              {lugarDe(r) && <p className="text-sm text-slate-500">{lugarDe(r)}</p>}
              {r.nota && <p className="text-sm text-slate-600">{r.nota}</p>}
            </div>
            <button onClick={() => onEliminar(r)} className="text-sm text-red-600 hover:underline">
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface Props {
  uid: string;
  campos: Campo[];
  nombresLotes: Record<string, string>;
}

export function RecordatoriosPanel({ uid, campos, nombresLotes }: Props) {
  const { pendientes, loading } = useRecordatorios(uid);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [error, setError] = useState("");

  const vencidos = pendientes.filter((r) => diasHasta(r.fecha) < 0);
  const proximos = pendientes.filter((r) => diasHasta(r.fecha) >= 0 && diasHasta(r.fecha) <= 7);
  const despues = pendientes.filter((r) => diasHasta(r.fecha) > 7);

  const lugarDe = (r: Recordatorio) => {
    const campo = campos.find((c) => c.id === r.campoId)?.nombre;
    const lote = r.loteId ? nombresLotes[r.loteId] : undefined;
    return [campo, lote].filter(Boolean).join(" · ");
  };

  const handleCrear = (datos: DatosRecordatorio) => {
    setError("");
    crearRecordatorio(uid, datos).catch(() => setError("No se pudo guardar el recordatorio."));
    setMostrarForm(false);
  };

  const handleHecho = (r: Recordatorio) => {
    marcarHecho(uid, r.id, true).catch(() => setError("No se pudo actualizar el recordatorio."));
  };

  const handleEliminar = (r: Recordatorio) => {
    if (!confirm(`¿Eliminar el recordatorio "${r.titulo}"?`)) return;
    eliminarRecordatorio(uid, r.id).catch(() => setError("No se pudo eliminar el recordatorio."));
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recordatorios</h2>
        <button
          onClick={() => setMostrarForm((v) => !v)}
          className="rounded-lg bg-primary px-3 py-1 text-sm font-medium text-white hover:bg-secondary"
        >
          {mostrarForm ? "Cerrar" : "+ Nuevo"}
        </button>
      </div>

      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}

      {mostrarForm && <RecordatorioForm uid={uid} campos={campos} onSubmit={handleCrear} />}

      {loading ? (
        <p className="text-slate-500">Cargando recordatorios...</p>
      ) : pendientes.length === 0 ? (
        <p className="text-slate-500">No tenés recordatorios pendientes.</p>
      ) : (
        <>
          <Lista titulo="Vencidos" items={vencidos} vencidos lugarDe={lugarDe} onHecho={handleHecho} onEliminar={handleEliminar} />
          <Lista titulo="Próximos 7 días" items={proximos} lugarDe={lugarDe} onHecho={handleHecho} onEliminar={handleEliminar} />
          <Lista titulo="Más adelante" items={despues} lugarDe={lugarDe} onHecho={handleHecho} onEliminar={handleEliminar} />
        </>
      )}
    </section>
  );
}