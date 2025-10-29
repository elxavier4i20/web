import { createContext, type ReactNode } from "react";

export const AuthContex = createContext({});

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <AuthContex.Provider value={{ name: "Elson Xavbier" }}>
      {children}
    </AuthContex.Provider>
  );
}
