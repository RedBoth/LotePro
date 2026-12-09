import { useState, type FormEvent } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import { Button } from "../../../components/ui/Button";
import {
  diasDesdeHoyInput,
  hoyInput,
  inputATimestamp,
  timestampAInput,
} from "../../../lib/fechas";
import {
  TIPOS_ACTIVIDAD,
  type Actividad,
  type DatosActividad,
  type RecordatorioDeActividad,
  type TipoActividad,
} from "../../../types";
import { AtajosDias } from "../../recordatorios/components/AtajosDias";
import { ETIQUETAS, UNIDADES } from "../constants";

interface Props {
  inicial?: Actividad;
  submitLabel: string;
  onSubmit: (datos: DatosActividad, recordatorio?: RecordatorioDeActividad) => void;
  onCancel?: () => void;
}

export function ActividadForm({ inicial, submitLabel, onSubmit, onCancel }: Props) {
  const [tipo, setTipo] = useState<TipoActividad>(inicial?.tipo ?? "siembra");
  const [fecha, setFecha] = useState(inicial ? timestampAInput(inicial.fecha) : hoyInput());
  const [insumo, setInsumo] = useState(inicial?.insumo ?? "");
  const [dosis, setDosis] = useState(inicial?.dosis?.toString() ?? "");
  const [unidad, setUnidad] = useState(inicial?.unidad ?? UNIDADES[0]);
  const [notas, setNotas] = useState(inicial?.notas ?? "");

  const [programar, setProgramar] = useState(false);
  const [recFecha, setRecFecha] = useState(diasDesdeHoyInput(15));
  const [recTitulo, setRecTitulo] = useState("");

  // Una nota no lleva insumo ni dosis
  const conInsumo = tipo !== "nota";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const recordatorio =
      !inicial && programar
        ? { titulo: recTitulo.trim(), fecha: inputATimestamp(recFecha) }
        : undefined;

    onSubmit(
      {
        tipo,
        fecha: inputATimestamp(fecha),
        insumo: conInsumo ? insumo.trim() || undefined : undefined,
        dosis: conInsumo && dosis ? Number(dosis) : undefined,
        unidad: conInsumo && dosis ? unidad : undefined,
        notas: notas.trim() || undefined,
      },
      recordatorio,
    );

    if (!inicial) {
      // Dejamos tipo y fecha para cargar varias seguidas
      setInsumo("");
      setDosis("");
      setNotas("");
      setProgramar(false);
      setRecTitulo("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Select
        id="act-tipo"
        label="Tipo"
        value={tipo}
        onChange={(e) => setTipo(e.target.value as TipoActividad)}
      >
        {TIPOS_ACTIVIDAD.map((t) => (
          <option key={t} value={t}>
            {ETIQUETAS[t]}
          </option>
        ))}
      </Select>

      <Input id="act-fecha" label="Fecha" type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} />

      {conInsumo && (
        <>
          <Input id="act-insumo" label="Insumo / semilla (opcional)" value={insumo} onChange={(e) => setInsumo(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input id="act-dosis" label="Dosis (opcional)" type="number" min="0" step="any" value={dosis} onChange={(e) => setDosis(e.target.value)} />
            <Select id="act-unidad" label="Unidad" value={unidad} onChange={(e) => setUnidad(e.target.value)}>
              {UNIDADES.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
          </div>
        </>
      )}

      <Textarea id="act-notas" label="Notas (opcional)" value={notas} onChange={(e) => setNotas(e.target.value)} />

      {!inicial && (
        <div className="mb-4 rounded-lg border border-slate-200 p-3">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={programar} onChange={(e) => setProgramar(e.target.checked)} />
            Programar un recordatorio
          </label>
          {programar && (
            <div className="mt-3">
              <Input id="act-rec-titulo" label="¿Qué hay que hacer?" required placeholder="Ej: segunda aplicación" value={recTitulo} onChange={(e) => setRecTitulo(e.target.value)} />
              <Input id="act-rec-fecha" label="¿Cuándo?" type="date" required value={recFecha} onChange={(e) => setRecFecha(e.target.value)} />
              <AtajosDias onElegir={setRecFecha} />
            </div>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <Button type="submit">{submitLabel}</Button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 hover:bg-slate-50">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}