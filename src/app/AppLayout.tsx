import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const CLAVE = "lotepro-sidebar-colapsada";

export default function AppLayout() {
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

  return (
    <div className="flex min-h-dvh bg-slate-50">
      <Sidebar colapsada={colapsada} onAlternar={alternar} />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}