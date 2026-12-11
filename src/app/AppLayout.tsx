import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";
import Sidebar from "./Sidebar";

const CLAVE = "lotepro-sidebar-colapsada";

export default function AppLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [colapsada, setColapsada] = useState(() => {
    try {
      return localStorage.getItem(CLAVE) === "1";
    } catch {
      return false;
    }
  });

  function alternar() {
    setColapsada((v) => {
      try {
        localStorage.setItem(CLAVE, v ? "0" : "1");
      } catch {
        /* sin storage, no pasa nada */
      }
      return !v;
    });
  }

  if (!user) return null;

  return (
    <div className="flex min-h-dvh bg-slate-50">
      <Sidebar
        uid={user.uid}
        email={user.email ?? ""}
        colapsada={colapsada}
        onAlternar={alternar}
        onNuevaActividad={() => navigate("/campos")}
        onSalir={() => void logout()}
      />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}