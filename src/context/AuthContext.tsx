import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { authApi, type AuthUser, type LoginPayload, type SignupPayload } from "../api/authApi";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (p: LoginPayload) => Promise<AuthUser>;
  signup: (p: SignupPayload) => Promise<AuthUser>;
  logout: () => void;
  updateUser: (u: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

const TOKEN_KEY = "aicp_token";
const USER_KEY = "aicp_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const t = window.localStorage.getItem(TOKEN_KEY);
      const u = window.localStorage.getItem(USER_KEY);
      if (t && u) {
        setToken(t);
        setUser(JSON.parse(u) as AuthUser);
      }
    } catch {}
    setLoading(false);
  }, []);

  const persist = (t: string, u: AuthUser) => {
    window.localStorage.setItem(TOKEN_KEY, t);
    window.localStorage.setItem(USER_KEY, JSON.stringify(u));
    setToken(t);
    setUser(u);
  };

  const login = useCallback(async (p: LoginPayload) => {
    const res = await authApi.login(p);
    persist(res.token, res.user);
    return res.user;
  }, []);

  const signup = useCallback(async (p: SignupPayload) => {
    const res = await authApi.signup(p);
    persist(res.token, res.user);
    return res.user;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((u: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...u };
      window.localStorage.setItem(USER_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<AuthState>(
    () => ({ user, token, isAuthenticated: !!token, loading, login, signup, logout, updateUser }),
    [user, token, loading, login, signup, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
