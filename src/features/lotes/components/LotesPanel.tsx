import { useState, type FormEvent } from "react";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { crearLote, eliminarLote } from "../api";
import { useLotes } from "../hooks/useLotes";
import type { Campo } from "../../../types";

interface Props {
  uid: string;
  campo: Campo;
}

export function LotesPanel({ uid, campo }: Props) {
  const { lotes, loading } = useLotes(uid, campo.id);
  const [nombre, setNombre] = useState("");
  const [hectareas, setHectareas] = useState("");
  const [cultivo, setCultivo] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    crearLote(uid, campo.id, {
      nombre,
      hectareas: hectareas ? Number(hectareas) : undefined,
      cultivoActual: cultivo.trim() || undefined,
    }).catch(() => setError("No se pudo crear el lote."));
    setNombre("");
    setHectareas("");
    setCultivo("");
  };

  const handleEliminar = (loteId: string, loteNombre: string) => {
    if (!confirm(`¿Eliminar el lote "${loteNombre}"?`)) return;
    eliminarLote(uid, campo.id, loteId).catch(() => setError("No se pudo eliminar el lote."));
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Lotes de "{campo.nombre}"</h2>

      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p className="text-slate-500">Cargando lotes...</p>
      ) : lotes.length === 0 ? (
        <p className="mb-4 text-slate-500">Todavía no hay lotes. Creá el primero abajo.</p>
      ) : (
        <ul className="mb-6 divide-y divide-slate-100">
          {lotes.map((lote) => (
            <li key={lote.id} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{lote.nombre}</p>
                <p className="text-sm text-slate-500">
                  {lote.hectareas ? `${lote.hectareas} ha` : "Sin superficie"}
                  {lote.cultivoActual ? ` · ${lote.cultivoActual}` : ""}
                </p>
              </div>
              <button
                onClick={() => handleEliminar(lote.id, lote.nombre)}
                className="text-sm text-red-600 hover:underline"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="border-t border-slate-100 pt-4">
        <h3 className="mb-3 font-medium">Nuevo lote</h3>
        <Input id="lote-nombre" label="Nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <Input id="lote-ha" label="Hectáreas (opcional)" type="number" min="0" step="any" value={hectareas} onChange={(e) => setHectareas(e.target.value)} />
        <Input id="lote-cultivo" label="Cultivo actual (opcional)" value={cultivo} onChange={(e) => setCultivo(e.target.value)} />
        <Button type="submit">Agregar lote</Button>
      </form>
    </section>
  );
}