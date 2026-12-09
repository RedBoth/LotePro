import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

const enlaces = [
  { to: "/", etiqueta: "Inicio", end: true },
  { to: "/campos", etiqueta: "Campos", end: false },
];

export function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-extrabold">
            Lote<span className="text-primary">Pro</span>
          </h1>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-600">{user?.nombre}</span>
            <button onClick={logout} className="rounded border border-slate-300 px-3 py-1 hover:bg-slate-50">
              Salir
            </button>
          </div>
        </div>
        <nav className="flex gap-1 px-4">
          {enlaces.map(({ to, etiqueta, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `border-b-2 px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`
              }
            >
              {etiqueta}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}