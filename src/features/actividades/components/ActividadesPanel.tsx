import { useState } from "react";
import { Select } from "../../../components/ui/Select";
import { formatearFecha } from "../../../lib/fechas";
import { TIPOS_ACTIVIDAD, type Actividad, type Campo, type DatosActividad, type Lote, type TipoActividad, type RecordatorioDeActividad } from "../../../types";
import { actualizarActividad, crearActividad, eliminarActividad } from "../api";
import { COLORES, ETIQUETAS } from "../constants";
import { useActividades } from "../hooks/useActividades";
import { ActividadForm } from "./ActividadForm";
import { exportarHistorialPDF } from "../pdf";
import { crearRecordatorio } from "../../recordatorios/api";

interface Props {
  uid: string;
  campo: Campo;
  lote: Lote;
}

export function ActividadesPanel({ uid, campo, lote }: Props) {
  const { actividades, loading } = useActividades(uid, lote.id);
  const [filtro, setFiltro] = useState<TipoActividad | "todas">("todas");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const visibles = filtro === "todas" ? actividades : actividades.filter((a) => a.tipo === filtro);

  const handleCrear = (datos: DatosActividad, recordatorio?: RecordatorioDeActividad) => {
    setError("");
    crearActividad(uid, campo.id, lote.id, datos).catch(() =>
      setError("No se pudo guardar la actividad."),
    );
    if (recordatorio) {
      crearRecordatorio(uid, { ...recordatorio, campoId: campo.id, loteId: lote.id }).catch(() =>
        setError("No se pudo guardar el recordatorio."),
      );
    }
  };

  const handleActualizar = (id: string, datos: DatosActividad) => {
    setError("");
    actualizarActividad(uid, id, datos).catch(() => setError("No se pudo actualizar la actividad."));
    setEditandoId(null);
  };

  const handleEliminar = (a: Actividad) => {
    if (!confirm(`¿Eliminar esta actividad (${ETIQUETAS[a.tipo]}, ${formatearFecha(a.fecha)})?`)) return;
    eliminarActividad(uid, a.id).catch(() => setError("No se pudo eliminar la actividad."));
  };

  const handleExportar = async () => {
    setError("");
    try {
      await exportarHistorialPDF({
        campo,
        lote,
        actividades: visibles,
        filtro: filtro === "todas" ? undefined : ETIQUETAS[filtro],
      });
    } catch (err) {
      console.error(err);
      setError("No se pudo generar el PDF.");
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Actividades de "{lote.nombre}"</h2>
        <button
          onClick={handleExportar}
          disabled={visibles.length === 0}
          className="rounded-lg border border-slate-300 px-3 py-1 text-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Exportar PDF
        </button>
      </div>

      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}

      <div className="mb-6 rounded-lg bg-slate-50 p-4">
        <h3 className="mb-3 font-medium">Nueva actividad</h3>
        <ActividadForm submitLabel="Guardar actividad" onSubmit={handleCrear} />
      </div>

      <Select
        id="act-filtro"
        label="Filtrar por tipo"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value as TipoActividad | "todas")}
      >
        <option value="todas">Todas</option>
        {TIPOS_ACTIVIDAD.map((t) => (
          <option key={t} value={t}>
            {ETIQUETAS[t]}
          </option>
        ))}
      </Select>

      {loading ? (
        <p className="text-slate-500">Cargando actividades...</p>
      ) : visibles.length === 0 ? (
        <p className="text-slate-500">No hay actividades para mostrar.</p>
      ) : (
        <ul className="space-y-3">
          {visibles.map((a) =>
            a.id === editandoId ? (
              <li key={a.id} className="rounded-lg border border-primary p-4">
                <ActividadForm
                  inicial={a}
                  submitLabel="Guardar cambios"
                  onSubmit={(datos) => handleActualizar(a.id, datos)}
                  onCancel={() => setEditandoId(null)}
                />
              </li>
            ) : (
              <li key={a.id} className="rounded-lg border border-slate-200 p-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${COLORES[a.tipo]}`}>
                    {ETIQUETAS[a.tipo]}
                  </span>
                  <span className="text-sm text-slate-500">{formatearFecha(a.fecha)}</span>
                </div>
                {(a.insumo || a.dosis) && (
                  <p className="text-sm font-medium">
                    {a.insumo}
                    {a.dosis ? ` · ${a.dosis} ${a.unidad ?? ""}` : ""}
                  </p>
                )}
                {a.notas && <p className="text-sm text-slate-600">{a.notas}</p>}
                <div className="mt-2 flex gap-4 text-sm">
                  <button onClick={() => setEditandoId(a.id)} className="text-primary hover:underline">
                    Editar
                  </button>
                  <button onClick={() => handleEliminar(a)} className="text-red-600 hover:underline">
                    Eliminar
                  </button>
                </div>
              </li>
            ),
          )}
        </ul>
      )}
    </section>
  );
}