import { useState, type FormEvent } from "react";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import { Button } from "../../../components/ui/Button";
import { hoyInput, inputATimestamp } from "../../../lib/fechas";
import { useLotes } from "../../lotes/hooks/useLotes";
import type { Campo, DatosRecordatorio } from "../../../types";
import { AtajosDias } from "./AtajosDias";

interface SelectorLoteProps {
  uid: string;
  campoId: string;
  value: string;
  onChange: (valor: string) => void;
}

function SelectorLote({ uid, campoId, value, onChange }: SelectorLoteProps) {
  const { lotes } = useLotes(uid, campoId);
  return (
    <Select id="rec-lote" label="Lote (opcional)" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Todo el campo</option>
      {lotes.map((l) => (
        <option key={l.id} value={l.id}>
          {l.nombre}
        </option>
      ))}
    </Select>
  );
}

interface Props {
  uid: string;
  campos: Campo[];
  onSubmit: (datos: DatosRecordatorio) => void;
}

export function RecordatorioForm({ uid, campos, onSubmit }: Props) {
  const [titulo, setTitulo] = useState("");
  const [fecha, setFecha] = useState(hoyInput());
  const [campoId, setCampoId] = useState("");
  const [loteId, setLoteId] = useState("");
  const [nota, setNota] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      titulo: titulo.trim(),
      fecha: inputATimestamp(fecha),
      campoId: campoId || undefined,
      loteId: loteId || undefined,
      nota: nota.trim() || undefined,
    });
    setTitulo("");
    setNota("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 rounded-lg bg-slate-50 p-4">
      <Input id="rec-titulo" label="¿Qué hay que hacer?" required placeholder="Ej: revisar pluviómetro" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <Input id="rec-fecha" label="¿Cuándo?" type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} />
      <AtajosDias onElegir={setFecha} />

      <Select
        id="rec-campo"
        label="Campo (opcional)"
        value={campoId}
        onChange={(e) => {
          setCampoId(e.target.value);
          setLoteId("");
        }}
      >
        <option value="">General (sin campo)</option>
        {campos.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </Select>

      {campoId && <SelectorLote key={campoId} uid={uid} campoId={campoId} value={loteId} onChange={setLoteId} />}

      <Textarea id="rec-nota" label="Nota (opcional)" value={nota} onChange={(e) => setNota(e.target.value)} />
      <Button type="submit">Guardar recordatorio</Button>
    </form>
  );
}