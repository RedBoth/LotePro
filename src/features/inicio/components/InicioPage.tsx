import { Link } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { useCampos } from "../../campos/hooks/useCampos";
import { RecordatoriosPanel } from "../../recordatorios/components/RecordatoriosPanel";
import { useNombresLotes } from "../hooks/useNombresLotes";
import { UltimasActividades } from "./UltimasActividades";

export function InicioPage() {
  const { user } = useAuth();
  const uid = user!.uid;

  const { campos, loading } = useCampos(uid);
  const nombresLotes = useNombresLotes(
    uid,
    campos.map((c) => c.id),
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      <h2 className="text-2xl font-bold">Hola, {user?.nombre}</h2>

      {!loading && campos.length === 0 && (
        <p className="rounded-lg bg-white p-4 shadow-sm">
          Todavía no tenés campos.{" "}
          <Link to="/campos" className="font-medium text-primary hover:underline">
            Creá el primero
          </Link>{" "}
          para empezar a cargar actividades.
        </p>
      )}

      <RecordatoriosPanel uid={uid} campos={campos} nombresLotes={nombresLotes} />
      <UltimasActividades uid={uid} campos={campos} nombresLotes={nombresLotes} />
    </div>
  );
}