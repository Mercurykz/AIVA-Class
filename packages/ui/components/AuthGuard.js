"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGuard = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const authStore_1 = require("@utils/authStore");
const navigation_1 = require("next/navigation");
const react_1 = require("react");
function AuthGuard({ children }) {
    const token = (0, authStore_1.useAuthStore)((s) => s.token);
    const router = (0, navigation_1.useRouter)();
    (0, react_1.useEffect)(() => {
        if (!token) {
            router.replace('/login');
        }
    }, [token, router]);
    if (!token)
        return null;
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: children });
}
exports.AuthGuard = AuthGuard;
