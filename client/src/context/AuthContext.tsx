import { createContext, useContext } from "react";

interface AuthState {
  role: string;
  token: string;
}

export const AuthContext = createContext<AuthState | null>({
  role: "patient",
  token: "",
});

export const useAuthContext = () => useContext(AuthContext);
