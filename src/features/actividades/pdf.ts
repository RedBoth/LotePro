import { formatearFecha, hoyInput } from "../../lib/fechas";
import type { Actividad, Campo, Lote } from "../../types";
import { ETIQUETAS } from "./constants";

interface Opciones {
  campo: Campo;
  lote: Lote;
  actividades: Actividad[];
  filtro?: string;
}

const aNombreDeArchivo = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, "_")
    .toLowerCase();

export async function exportarHistorialPDF({ campo, lote, actividades, filtro }: Opciones) {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setTextColor(77, 124, 15);
  doc.text("Historial de actividades", 14, 20);

  doc.setFontSize(11);
  doc.setTextColor(60);
  const lineas = [
    `Campo: ${campo.nombre}`,
    `Lote: ${lote.nombre}${lote.hectareas ? ` (${lote.hectareas} ha)` : ""}`,
  ];
  if (lote.cultivoActual) lineas.push(`Cultivo actual: ${lote.cultivoActual}`);
  if (filtro) lineas.push(`Filtro: ${filtro}`);
  lineas.push(`Emitido: ${new Date().toLocaleDateString("es-AR")}`);
  lineas.forEach((linea, i) => doc.text(linea, 14, 29 + i * 6));

  const ordenadas = [...actividades].sort((a, b) => a.fecha.toMillis() - b.fecha.toMillis());

  autoTable(doc, {
    startY: 29 + lineas.length * 6 + 4,
    head: [["Fecha", "Tipo", "Insumo", "Dosis", "Notas"]],
    body: ordenadas.map((a) => [
      formatearFecha(a.fecha),
      ETIQUETAS[a.tipo],
      a.insumo ?? "",
      a.dosis ? `${a.dosis} ${a.unidad ?? ""}`.trim() : "",
      a.notas ?? "",
    ]),
    headStyles: { fillColor: [77, 124, 15] },
    styles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 24 },
      1: { cellWidth: 28 },
      2: { cellWidth: 36 },
      3: { cellWidth: 24 },
    },
  });

  const total = doc.getNumberOfPages();
  const { width, height } = doc.internal.pageSize;
  doc.setFontSize(9);
  doc.setTextColor(120);
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.text(`Página ${i} de ${total}`, width / 2, height - 8, { align: "center" });
  }

  doc.save(
    `historial_${aNombreDeArchivo(campo.nombre)}_${aNombreDeArchivo(lote.nombre)}_${hoyInput()}.pdf`,
  );
}