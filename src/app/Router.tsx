import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LoginPage } from "../features/auth/components/LoginPage";
import { RegisterPage } from "../features/auth/components/RegisterPage";
import { CamposPage } from "../features/campos/components/CamposPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { AppLayout } from "./AppLayout";
import { InicioPage } from "../features/inicio/components/InicioPage";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<InicioPage />} />
            <Route path="/campos" element={<CamposPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}