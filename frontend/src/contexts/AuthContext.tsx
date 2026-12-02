import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { jwtDecode } from "jwt-decode";
import { api } from "../services/api";

interface JwtPayload {
  id: string;
  name: string;
  email: string;
  exp: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (access?: string, refresh?: string, loggedUser?: User) => void;
  logout: () => Promise<void>;
  updateUser: (updatedUser: Partial<User>) => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const decodeUser = (jwtToken: string): User | null => {
    try {
      const decoded: JwtPayload = jwtDecode(jwtToken);
      if (typeof decoded.id !== "string" || !decoded.id) {
        return null;
      }
      return { id: decoded.id, name: decoded.name, email: decoded.email };
    } catch {
      return null;
    }
  };

  const checkAuth = useCallback(async () => {
    try {
      const res = await api.get("/auth/me");
      if (res.data?.user) {
        setUser(res.data.user);
        setToken("authenticated");
        return true;
      }
    } catch {
      
      try {
        const refreshRes = await api.post("/auth/refresh");
        if (refreshRes.data?.accessToken) {
          const retryRes = await api.get("/auth/me");
          if (retryRes.data?.user) {
            setUser(retryRes.data.user);
            setToken("authenticated");
            return true;
          }
        }
      } catch {
        setUser(null);
        setToken(null);
        return false;
      }
    } finally {
      setLoading(false);
    }
    setUser(null);
    setToken(null);
    return false;
  }, []);

  const login = (access?: string, _refresh?: string, loggedUser?: User) => {
    if (loggedUser) {
      setUser(loggedUser);
      setToken("authenticated");
    } else if (access) {
      const decoded = decodeUser(access);
      if (decoded) {
        setUser(decoded);
        setToken("authenticated");
      } else {
        checkAuth();
      }
    } else {
      checkAuth();
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.error("Erro ao chamar endpoint de logout:", err);
    } finally {
      setToken(null);
      setUser(null);
    }
  };

  const updateUser = (updatedFields: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : null));
  };

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (res) => res,
      async (error) => {
        const original = error.config;
        if (
          error.response?.status === 401 &&
          !original._retry &&
          !original.url?.includes("/auth/login") &&
          !original.url?.includes("/auth/refresh") &&
          !original.url?.includes("/auth/me") &&
          !original.url?.includes("/auth/logout")
        ) {
          original._retry = true;
          try {
            await api.post("/auth/refresh");
            return api(original);
          } catch (refreshErr) {
            setUser(null);
            setToken(null);
            return Promise.reject(refreshErr);
          }
        }
        return Promise.reject(error);
      }
    );
    return () => api.interceptors.response.eject(interceptor);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve estar dentro de AuthProvider");
  return ctx;
};
