import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { api, AuthUser } from "@/lib/api";

export type AppRole = "model" | "client" | "admin";

interface AuthCtx {
  user: AuthUser | null;
  session: { access_token: string } | null;
  roles: AppRole[];
  loading: boolean;
  signIn: (payload: { email: string; password: string }) => Promise<AuthUser>;
  signUp: (payload: { name: string; email: string; password: string; role: AppRole }) => Promise<AuthUser>;
  signOut: () => Promise<void>;
  refreshRoles: () => Promise<void>;
}

const AuthContext = createContext<AuthCtx | undefined>(undefined);
const TOKEN_KEY = "modelconnect_token";
const USER_KEY = "modelconnect_user";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const persist = (nextToken: string | null, nextUser: AuthUser | null) => {
    if (nextToken) localStorage.setItem(TOKEN_KEY, nextToken);
    else localStorage.removeItem(TOKEN_KEY);

    if (nextUser) localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    else localStorage.removeItem(USER_KEY);

    setToken(nextToken);
    setUser(nextUser);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    const savedUser = localStorage.getItem(USER_KEY);

    if (savedToken && savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as AuthUser;
        setToken(savedToken);
        setUser(parsed);
        api.me(savedToken)
          .then((data) => setUser(data.user))
          .catch(() => persist(null, null))
          .finally(() => setLoading(false));
        return;
      } catch {
        persist(null, null);
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (payload: { email: string; password: string }) => {
    const data = await api.login(payload);
    persist(data.token, data.user);
    return data.user;
  };

  const signUp = async (payload: { name: string; email: string; password: string; role: AppRole }) => {
    const data = await api.register(payload);
    persist(data.token, data.user);
    return data.user;
  };

  const signOut = async () => {
    persist(null, null);
  };

  const refreshRoles = async () => {
    if (!token) return;
    const data = await api.me(token);
    setUser(data.user);
  };

  const value = useMemo(
    () => ({
      user,
      session: token ? { access_token: token } : null,
      roles: user ? [user.role] : [],
      loading,
      signIn,
      signUp,
      signOut,
      refreshRoles,
    }),
    [user, token, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
