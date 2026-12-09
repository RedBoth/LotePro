import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { mensajeDeError } from "../api";

export function LoginPage() {
  const { user, login } = useAuth();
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
      await login(email, password);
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
        <Input id="email" label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input id="password" label="Contraseña" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" loading={loading}>Iniciar sesión</Button>
        <p className="mt-4 text-center text-sm text-slate-600">
          ¿No tenés cuenta? <Link to="/registro" className="font-medium text-primary">Registrate</Link>
        </p>
      </form>
    </div>
  );
}