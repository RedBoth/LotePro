import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { AuthContext } from "./AuthContext";
import { loginRequest, logoutRequest, signupRequest, toAppUser } from "./api";
import type { AppUser } from "./types";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser ? toAppUser(firebaseUser) : null);
      setLoading(false);
    });
  }, []);

  const login = async (email: string, password: string) => {
    await loginRequest(email, password);
  };

  const signup = async (nombre: string, email: string, password: string) => {
    setUser(await signupRequest(nombre, email, password));
  };

  const logout = async () => {
    await logoutRequest();
  };

  return (
    <AuthContext.Provider value={{user, loading, login, signup, logout}}>
      {children}
    </AuthContext.Provider>
  );
}