import { createContext } from "react";

export type TAuthContext = {
  user: {
    id: number;
    name: string;
    username: string;
  } | null;
  isLoading: boolean;
  logout: () => void;
  refreshSession: (token: string) => Promise<void>;
};

export const AuthContext = createContext<TAuthContext>({
  user: null,
  isLoading: false,
  logout: () => {},
  refreshSession: async(token) => {},
});
