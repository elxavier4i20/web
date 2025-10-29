import { useState } from "react";
import { createContext, type ReactNode } from "react";

type AuthContext = {
  session: null | UserApiResponse;
};

export const AuthContex = createContext({} as AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<null | UserApiResponse>(null);
  return (
    <AuthContex.Provider value={{ session }}>{children}</AuthContex.Provider>
  );
}
