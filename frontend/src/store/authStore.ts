import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "operator" | "supervisor" | "admin";

interface UserProfile {
    username: string;
    email?: string;
    role: UserRole;
}

interface AuthStore {
    isLoggedIn: boolean;
    user: UserProfile | null;
    token: string | null;
    login: (user: UserProfile , token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            isLoggedIn: false,
            user: null,
            token: null,

            login: (user, token) => {
                localStorage.setItem("token", token),
                set({ isLoggedIn: true, user, token });
            },

            logout: () => {
                localStorage.removeItem("token")
                set({ isLoggedIn: false, user: null, token: null });
            }
        }), { name: "auth-storage" }
    )
)