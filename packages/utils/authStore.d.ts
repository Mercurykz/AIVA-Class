interface AuthState {
    user: null | {
        id: string;
        name: string;
        email: string;
        role: string;
    };
    token: string | null;
    setUser: (user: AuthState['user']) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
    restore: () => void;
}
export declare const useAuthStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AuthState>>;
interface AuthState {
    user: null | {
        id: string;
        name: string;
        email: string;
        role: string;
    };
    token: string | null;
    setUser: (user: AuthState['user']) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
    restore: () => void;
}
export declare const useAuthStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AuthState>>;
export {};
//# sourceMappingURL=authStore.d.ts.map