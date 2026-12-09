import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { mensajeDeError } from "../api";

export function RegisterPage() {
  const { user, signup } = useAuth();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(nombre.trim(), email, password);
    } catch (err) {
      const code = (err as { code?: string }).code ?? "";
      setError(mensajeDeError(code));
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-extrabold">
          Lote<span className="text-primary">Pro</span>
        </h1>
        {error && <p className="mb-4 rounded-lg bg-red-100 p-2 text-sm text-red-700">{error}</p>}
        <Input id="nombre" label="Nombre y apellido" required minLength={2} value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <Input id="email" label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input id="password" label="Contraseña (mínimo 6)" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" loading={loading}>Crear cuenta</Button>
        <p className="mt-4 text-center text-sm text-slate-600">
          ¿Ya tenés cuenta? <Link to="/login" className="font-medium text-primary">Iniciá sesión</Link>
        </p>
      </form>
    </div>
  );
}