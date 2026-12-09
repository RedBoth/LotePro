import { useState, type FormEvent } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import { Button } from "../../../components/ui/Button";
import { hoyInput, inputATimestamp, timestampAInput } from "../../../lib/fechas";
import {
  TIPOS_ACTIVIDAD,
  type Actividad,
  type DatosActividad,
  type TipoActividad,
} from "../../../types";
import { ETIQUETAS, UNIDADES } from "../constants";

interface Props {
  inicial?: Actividad;
  submitLabel: string;
  onSubmit: (datos: DatosActividad) => void;
  onCancel?: () => void;
}

export function ActividadForm({ inicial, submitLabel, onSubmit, onCancel }: Props) {
  const [tipo, setTipo] = useState<TipoActividad>(inicial?.tipo ?? "siembra");
  const [fecha, setFecha] = useState(inicial ? timestampAInput(inicial.fecha) : hoyInput());
  const [insumo, setInsumo] = useState(inicial?.insumo ?? "");
  const [dosis, setDosis] = useState(inicial?.dosis?.toString() ?? "");
  const [unidad, setUnidad] = useState(inicial?.unidad ?? UNIDADES[0]);
  const [notas, setNotas] = useState(inicial?.notas ?? "");

  const conInsumo = tipo !== "nota";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      tipo,
      fecha: inputATimestamp(fecha),
      insumo: conInsumo ? insumo.trim() || undefined : undefined,
      dosis: conInsumo && dosis ? Number(dosis) : undefined,
      unidad: conInsumo && dosis ? unidad : undefined,
      notas: notas.trim() || undefined,
    });
    if (!inicial) {
      setInsumo("");
      setDosis("");
      setNotas("");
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