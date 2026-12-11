import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { ChevronsLeft, ChevronsRight, House, LogOut, Sprout } from "lucide-react";
import { auth } from "../lib/firebase";

interface Props {
  colapsada: boolean;
  onAlternar: () => void;
}

const ITEMS = [
  { to: "/", etiqueta: "Inicio", icono: House, end: true },
  { to: "/campos", etiqueta: "Campos", icono: Sprout, end: false },
];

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

export default function Sidebar({ colapsada, onAlternar }: Props) {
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

      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {ITEMS.map(({ to, etiqueta, icono: Icono, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={colapsada ? etiqueta : undefined}
            className={({ isActive }) =>
              `${claseItem} ${
                isActive
                  ? "bg-lime text-on-lime"
                  : "text-side-muted hover:bg-side-hover hover:text-white"
              }`
            }
          >
            <Icono size={20} className="shrink-0" />
            <Etiqueta visible={!colapsada}>{etiqueta}</Etiqueta>
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-side-line p-3">
        <button
          type="button"
          onClick={onAlternar}
          aria-label={colapsada ? "Expandir barra lateral" : "Contraer barra lateral"}
          title={colapsada ? "Expandir" : "Contraer"}
          className={`${claseItem} text-side-muted hover:bg-side-hover hover:text-white`}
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
          onClick={() => signOut(auth)}
          title={colapsada ? "Salir" : undefined}
          className={`${claseItem} text-side-muted hover:bg-side-hover hover:text-white`}
        >
          <LogOut size={20} className="shrink-0" />
          <Etiqueta visible={!colapsada}>Salir</Etiqueta>
        </button>
      </div>
    </aside>
  );
}