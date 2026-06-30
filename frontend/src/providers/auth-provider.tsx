import { BACKEND_API_URL } from "@/lib/utils";
import axios from "axios";
import { useEffect, useState } from "react";
import type { TAuthContext } from "@/context/auth-context";
import { AuthContext } from "@/context/auth-context";
import { json } from "zod";

// AuthProvider

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<TAuthContext["user"]>(null);
  const [isLoading, setIsLoading] = useState(false);
  const refreshSession = async (token: string) => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${BACKEND_API_URL}/auth/session`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data);
      await localStorage.setItem("user", JSON.stringify(response.data.user));
      setSession((prevSession) => {
        console.log({ "response.data": response.data });
        return {
          id: response.data.user.id,
          name: response.data.user.name,
          username: response.data.user.username,
        };
      });
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const getSession = async () => {
      const token = await localStorage.getItem("token");
      try {
        setIsLoading(true);
        const response = await axios.get(`${BACKEND_API_URL}/auth/session`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response.data);
        setSession((prevSession) => {
          console.log({ "response.data": response.data });
          return {
            id: response.data.user.id,
            name: response.data.user.name,
            username: response.data.user.username,
          };
        });
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getSession();
  }, []);

  const logout = async () => {
    await localStorage.removeItem("token");
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: session,
        isLoading: isLoading,
        logout: logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
