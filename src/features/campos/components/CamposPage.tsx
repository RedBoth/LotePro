import { useState, type FormEvent } from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { LotesPanel } from "../../lotes/components/LotesPanel";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { crearCampo, eliminarCampo } from "../api";
import { useCampos } from "../hooks/useCampos";

export function CamposPage() {
  const { user } = useAuth();
  const uid = user!.uid;

  const { campos, loading } = useCampos(uid);
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const activo = campos.find((c) => c.id === seleccionadoId) ?? campos[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    crearCampo(uid, nombre).catch(() => setError("No se pudo crear el campo."));
    setNombre("");
  };

  const handleEliminar = () => {
    if (!activo) return;
    if (!confirm(`¿Eliminar el campo "${activo.nombre}" y todos sus lotes?`)) return;
    eliminarCampo(uid, activo.id).catch(() => setError("No se pudo eliminar el campo."));
  };

  if (loading) return <p className="p-4 text-slate-500">Cargando tus campos...</p>;

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      {error && <p className="rounded bg-red-100 p-2 text-sm text-red-700">{error}</p>}

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Mis campos</h2>

        {campos.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {campos.map((campo) => (
              <button
                key={campo.id}
                onClick={() => setSeleccionadoId(campo.id)}
                className={`rounded-md border px-4 py-2 font-medium transition ${
                  campo.id === activo?.id
                    ? "border-primary bg-primary text-white"
                    : "border-slate-300 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                {campo.nombre}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Input id="campo-nombre" label="Nuevo campo" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <Button type="submit">Agregar campo</Button>
        </form>
      </section>

      {activo ? (
        <>
          <LotesPanel key={activo.id} uid={uid} campo={activo} />
          <div className="flex justify-end">
            <button onClick={handleEliminar} className="text-sm text-red-600 hover:underline">
              Eliminar campo "{activo.nombre}"
            </button>
          </div>
        </>
      ) : (
        <p className="text-center text-slate-500">Creá tu primer campo para empezar.</p>
      )}
    </div>
  );
}