import { Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

export function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex items-center justify-between bg-white px-4 py-3 shadow-sm">
        <h1 className="text-xl font-extrabold">
          Lote<span className="text-primary">Pro</span>
        </h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-600">{user?.nombre}</span>
          <button onClick={logout} className="rounded border border-slate-300 px-3 py-1 hover:bg-slate-50">
            Salir
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}