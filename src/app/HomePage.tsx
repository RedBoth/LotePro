import { useAuth } from "../features/auth/hooks/useAuth";

export function HomePage() {
  const { user, logout } = useAuth();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Hola, {user?.nombre}</h1>
      <button onClick={logout} className="mt-4 rounded bg-primary px-4 py-2 text-white">
        Salir
      </button>
    </div>
  );
}