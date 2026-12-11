import { useState } from "react";
import { NavLink, useMatch } from "react-router-dom";
import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  House,
  LogOut,
  Plus,
  Sprout,
} from "lucide-react";
import { useCampos } from "../features/campos/hooks/useCampos";
import { useVencidos } from "../features/recordatorios/hooks/useVencidos";

interface Props {
  uid: string;
  email: string;
  colapsada: boolean;
  onAlternar: () => void;
  onNuevaActividad: () => void;
  onSalir: () => void;
}

const COLORES_CAMPO = ["#A3E635", "#38BDF8", "#FBBF24", "#F472B6", "#A78BFA", "#2DD4BF"];

function Etiqueta({ visible, children }: { visible: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
        visible ? "max-w-44 opacity-100" : "max-w-0 opacity-0"
      }`}
    >
      {children}
    </span>
  );
}

const claseItem =
  "flex h-11 items-center gap-3 rounded-xl px-[18px] text-sm font-medium transition-colors";
const claseInactivo = "text-side-muted hover:bg-side-hover hover:text-white";
const claseActivo = "bg-lime text-on-lime";

export default function Sidebar({ uid, email, colapsada, onAlternar, onNuevaActividad, onSalir }: Props) {
  const { campos } = useCampos(uid);
  const vencidos = useVencidos(uid);
  const [camposAbierto, setCamposAbierto] = useState(true);
  const enCampos = useMatch("/campos/*") !== null;

  const mostrarSub = camposAbierto && !colapsada;
  const inicial = (email || "?").charAt(0).toUpperCase();

  return (
    <aside
      className={`sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-side-line bg-side text-white transition-[width] duration-200 ease-out md:flex ${
        colapsada ? "w-20" : "w-72"
      }`}
    >
      <div className="flex h-16 items-center gap-3 px-4.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime text-on-lime">
          <Sprout size={22} />
        </span>
        <Etiqueta visible={!colapsada}>
          <span className="text-lg font-bold">LotePro</span>
        </Etiqueta>
      </div>

      <div className="px-3 pt-2">
        <button
          type="button"
          onClick={onNuevaActividad}
          title={colapsada ? "Nueva actividad" : undefined}
          className="flex h-11 w-full items-center gap-3 rounded-xl bg-lime px-4.5 text-sm font-semibold text-on-lime transition-colors hover:bg-lime-300"
        >
          <Plus size={20} className="shrink-0" />
          <Etiqueta visible={!colapsada}>Nueva actividad</Etiqueta>
        </button>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto px-3">
        <NavLink
          to="/"
          end
          title={colapsada ? "Inicio" : undefined}
          className={({ isActive }) => `${claseItem} ${isActive ? claseActivo : claseInactivo}`}
        >
          <span className="relative shrink-0">
            <House size={20} />
            {vencidos > 0 && colapsada && (
              <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-red-500 ring-2 ring-side" />
            )}
          </span>
          <Etiqueta visible={!colapsada}>Inicio</Etiqueta>
          {vencidos > 0 && !colapsada && (
            <span className="ml-auto grid min-w-5 place-items-center rounded-full bg-red-600 px-1.5 text-xs font-bold text-white">
              {vencidos}
            </span>
          )}
        </NavLink>

        <div className="flex items-center gap-1">
          <NavLink
            to="/campos"
            end
            title={colapsada ? "Campos" : undefined}
            className={({ isActive }) =>
              `${claseItem} flex-1 ${
                isActive ? claseActivo : enCampos ? "text-white" : claseInactivo
              }`
            }
          >
            <Sprout size={20} className="shrink-0" />
            <Etiqueta visible={!colapsada}>Campos</Etiqueta>
          </NavLink>
          {!colapsada && (
            <button
              type="button"
              onClick={() => setCamposAbierto((v) => !v)}
              aria-label={camposAbierto ? "Ocultar campos" : "Mostrar campos"}
              aria-expanded={camposAbierto}
              className="grid size-9 shrink-0 place-items-center rounded-lg text-side-muted transition-colors hover:bg-side-hover hover:text-white"
            >
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${camposAbierto ? "" : "-rotate-90"}`}
              />
            </button>
          )}
        </div>

        <div
          inert={!mostrarSub}
          className={`grid transition-[grid-template-rows] duration-200 ease-out ${
            mostrarSub ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <ul className="flex min-h-0 flex-col gap-0.5 overflow-hidden pl-5">
            {campos.map((c, i) => (
              <li key={c.id}>
                <NavLink
                  to={`/campos/${c.id}`}
                  className={({ isActive }) =>
                    `flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${
                      isActive ? "bg-side-hover text-white" : claseInactivo
                    }`
                  }
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: COLORES_CAMPO[i % COLORES_CAMPO.length] }}
                  />
                  <span className="truncate">{c.nombre}</span>
                </NavLink>
              </li>
            ))}
            {campos.length === 0 && (
              <li className="px-3 py-2 text-xs text-side-muted">Todavía no hay campos</li>
            )}
          </ul>
        </div>
      </nav>

      <div className="flex flex-col gap-1 border-t border-side-line p-3">
        <button
          type="button"
          onClick={onAlternar}
          aria-label={colapsada ? "Expandir barra lateral" : "Contraer barra lateral"}
          title={colapsada ? "Expandir" : undefined}
          className={`${claseItem} ${claseInactivo}`}
        >
          {colapsada ? (
            <ChevronsRight size={20} className="shrink-0" />
          ) : (
            <ChevronsLeft size={20} className="shrink-0" />
          )}
          <Etiqueta visible={!colapsada}>Contraer</Etiqueta>
        </button>

        <button
          type="button"
          onClick={onSalir}
          title={colapsada ? "Salir" : undefined}
          className={`${claseItem} ${claseInactivo}`}
        >
          <LogOut size={20} className="shrink-0" />
          <Etiqueta visible={!colapsada}>Salir</Etiqueta>
        </button>

        <div className="mt-1 flex items-center gap-3 rounded-xl px-3.5 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-side-hover text-sm font-bold text-lime">
            {inicial}
          </span>
          <Etiqueta visible={!colapsada}>
            <span className="block max-w-36 truncate text-xs text-side-muted">{email}</span>
          </Etiqueta>
        </div>
      </div>
    </aside>
  );
}