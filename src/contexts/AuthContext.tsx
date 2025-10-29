import { useState } from "react";
import { createContext, type ReactNode } from "react";

type AuthContext = {
  session: null | UserApiResponse;
  save: (data: UserApiResponse) => void;
};

const LOCAL_STORAGE_KEY = "@refund";

export const AuthContex = createContext({} as AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<null | UserApiResponse>(null);

  function save(data: UserApiResponse) {
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY}:user`,
      JSON.stringify(data.user)
    );
    localStorage.setItem(`${LOCAL_STORAGE_KEY}:token`, data.token);

    setSession(data);
  }

  return (
    <AuthContex.Provider value={{ session, save }}>
      {children}
    </AuthContex.Provider>
  );
}
