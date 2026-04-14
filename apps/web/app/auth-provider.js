"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const authStore_1 = require("../../../packages/utils/authStore");
const api_1 = require("../../../packages/utils/api");
function AuthProvider({ children }) {
    const token = (0, authStore_1.useAuthStore)((s) => s.token);
    const setUser = (0, authStore_1.useAuthStore)((s) => s.setUser);
    const restore = (0, authStore_1.useAuthStore)((s) => s.restore);
    (0, react_1.useEffect)(() => {
        restore();
    }, [restore]);
    (0, react_1.useEffect)(() => {
        if (token) {
            (0, api_1.me)(token)
                .then((user) => setUser(user))
                .catch(() => setUser(null));
        }
    }, [token, setUser]);
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: children });
}
exports.AuthProvider = AuthProvider;
