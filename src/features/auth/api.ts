import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "../../lib/firebase";
import type { AppUser } from "./types";

export const toAppUser = (user: User): AppUser => ({
  uid: user.uid,
  email: user.email,
  nombre: user.displayName ?? "",
});

export const loginRequest = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email, password);

export async function signupRequest(nombre: string, email: string, password: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: nombre });
  return toAppUser(cred.user);
}

export const logoutRequest = () => signOut(auth);

export function mensajeDeError(code: string): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ese email ya está registrado.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Probá más tarde.";
    default:
      return "Ocurrió un error. Intentá de nuevo.";
  }
}