import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";

export const useAuth = () => {
  const session = useContext(AuthContext);

  return {session};
};
