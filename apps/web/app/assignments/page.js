"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const AppShell_1 = require("@ui/AppShell");
const AuthGuard_1 = require("@ui/AuthGuard");
const authStore_1 = require("../../../packages/utils/authStore");
const react_query_1 = require("@tanstack/react-query");
const api_1 = require("../../../packages/utils/api");
function AssignmentsPage() {
    const token = (0, authStore_1.useAuthStore)((s) => s.token);
    const { data, isLoading, error } = (0, react_query_1.useQuery)({
        queryKey: ['assignments'],
        queryFn: () => (0, api_1.getAssignments)(token),
        enabled: !!token,
    });
    return ((0, jsx_runtime_1.jsx)(AuthGuard_1.AuthGuard, { children: (0, jsx_runtime_1.jsxs)(AppShell_1.AppShell, { children: [(0, jsx_runtime_1.jsx)("h1", { className: "text-2xl font-bold mb-4", children: "Atividades" }), isLoading && (0, jsx_runtime_1.jsx)("div", { children: "Carregando..." }), error && (0, jsx_runtime_1.jsx)("div", { className: "text-red-500", children: "Erro ao carregar atividades" }), (0, jsx_runtime_1.jsx)("ul", { className: "space-y-2", children: data?.map((assignment) => ((0, jsx_runtime_1.jsxs)("li", { className: "bg-white dark:bg-neutral-800 rounded p-4 shadow", children: [(0, jsx_runtime_1.jsx)("div", { className: "font-semibold", children: assignment.title }), (0, jsx_runtime_1.jsx)("div", { className: "text-sm text-gray-500 dark:text-gray-300", children: assignment.dueDate }), (0, jsx_runtime_1.jsx)("div", { className: "text-xs text-gray-400 dark:text-gray-400", children: assignment.description })] }, assignment.id))) })] }) }));
}
exports.default = AssignmentsPage;
