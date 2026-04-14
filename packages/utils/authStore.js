"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuthStore = void 0;
// This file has been moved to src/authStore.ts
// Update your imports accordingly.
const zustand_1 = require("zustand");
const TOKEN_KEY = 'lms_token';
exports.useAuthStore = (0, zustand_1.create)((set) => ({
    user: null,
    token: null,
    setUser: (user) => set({ user }),
    setToken: (token) => {
        if (token) {
            localStorage.setItem(TOKEN_KEY, token);
        }
        else {
            localStorage.removeItem(TOKEN_KEY);
        }
        set({ token });
    },
    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        set({ user: null, token: null });
    },
    restore: () => {
        const token = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
        if (token)
            set({ token });
    },
}));
