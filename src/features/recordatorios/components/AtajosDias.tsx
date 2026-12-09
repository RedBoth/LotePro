import { diasDesdeHoyInput } from "../../../lib/fechas";

export function AtajosDias({ onElegir }: { onElegir: (valor: string) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2 text-sm">
      {[7, 15, 30].map((dias) => (
        <button
          key={dias}
          type="button"
          onClick={() => onElegir(diasDesdeHoyInput(dias))}
          className="rounded-full border border-slate-300 px-3 py-1 hover:bg-slate-50"
        >
          En {dias} días
        </button>
      ))}
    </div>
  );
}