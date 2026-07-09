import axiosInstance from "./axiosInstance";

export type UserRole = "user" | "admin";
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
export interface AuthResponse {
  token: string;
  user: AuthUser;
}
export interface LoginPayload {
  email: string;
  password: string;
}
export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

const mockDelay = <T,>(data: T, ms = 700) =>
  new Promise<T>((r) => setTimeout(() => r(data), ms));

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    // Mock: admin@demo.com/admin => admin, anything else => user
    const role: UserRole = payload.email.toLowerCase().startsWith("admin") ? "admin" : "user";
    return mockDelay({
      token: "mock_" + Math.random().toString(36).slice(2),
      user: {
        id: "u_" + Math.random().toString(36).slice(2, 8),
        name: payload.email.split("@")[0].replace(/^\w/, (c) => c.toUpperCase()),
        email: payload.email,
        role,
        avatar: `https://i.pravatar.cc/120?u=${encodeURIComponent(payload.email)}`,
      },
    });
    // Real: return (await axiosInstance.post<AuthResponse>("/auth/login", payload)).data;
  },
  async signup(payload: SignupPayload): Promise<AuthResponse> {
    return mockDelay({
      token: "mock_" + Math.random().toString(36).slice(2),
      user: {
        id: "u_" + Math.random().toString(36).slice(2, 8),
        name: payload.name,
        email: payload.email,
        role: payload.role || "user",
        avatar: `https://i.pravatar.cc/120?u=${encodeURIComponent(payload.email)}`,
      },
    });
  },
  async logout(): Promise<void> {
    return mockDelay(undefined);
  },
  async getCurrentUser(): Promise<AuthUser | null> {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem("aicp_user");
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  },
  _axios: axiosInstance,
};
