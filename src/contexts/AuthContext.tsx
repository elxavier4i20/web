import { useState } from "react";
import { createContext, type ReactNode } from "react";

type AuthContext = {
  session: null | UserApiResponse;
  save: (data: UserApiResponse) => void;
};

export const AuthContex = createContext({} as AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<null | UserApiResponse>(null);

  function save(data: UserApiResponse) {
    setSession(data);
  }

  return (
    <AuthContex.Provider value={{ session, save }}>
      {children}
    </AuthContex.Provider>
  );
}
