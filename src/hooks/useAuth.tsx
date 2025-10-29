import { use } from "react";

import { AuthContex } from "../contexts/AuthContext";

export function useAuth() {
  const context = use(AuthContex);

  return context;
}
