"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const authStore_1 = require("../../../packages/utils/authStore");
const react_query_1 = require("@tanstack/react-query");
const api_1 = require("../../../packages/utils/api");
const token = (0, authStore_1.useAuthStore)((s) => s.token);
const { data, isLoading, error } = (0, react_query_1.useQuery)({
    queryKey: ['announcements'],
    queryFn: () => (0, api_1.getAnnouncements)(token),
    enabled: !!token,
});
return ((0, jsx_runtime_1.jsx)(AuthGuard_1.AuthGuard, { children: (0, jsx_runtime_1.jsxs)(AppShell_1.AppShell, { children: [(0, jsx_runtime_1.jsx)("h1", { className: "text-2xl font-bold mb-4", children: "Avisos" }), isLoading && (0, jsx_runtime_1.jsx)("div", { children: "Carregando..." }), error && (0, jsx_runtime_1.jsx)("div", { className: "text-red-500", children: "Erro ao carregar avisos" }), (0, jsx_runtime_1.jsx)("ul", { className: "space-y-2", children: data?.map((announcement) => ((0, jsx_runtime_1.jsxs)("li", { className: "bg-white dark:bg-neutral-800 rounded p-4 shadow", children: [(0, jsx_runtime_1.jsx)("div", { className: "font-semibold", children: announcement.title }), (0, jsx_runtime_1.jsx)("div", { className: "text-xs text-gray-400 dark:text-gray-400", children: announcement.content }), (0, jsx_runtime_1.jsx)("div", { className: "text-sm text-gray-500 dark:text-gray-300", children: announcement.createdAt })] }, announcement.id))) })] }) }));
