"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const authStore_1 = require("../../../packages/utils/authStore");
const navigation_1 = require("next/navigation");
function LogoutPage() {
    const logout = (0, authStore_1.useAuthStore)((s) => s.logout);
    const router = (0, navigation_1.useRouter)();
    // Efetua logout e redireciona
    logout();
    if (typeof window !== 'undefined') {
        router.replace('/login');
    }
    return null;
}
exports.default = LogoutPage;
