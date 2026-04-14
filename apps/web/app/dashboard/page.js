"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const AppShell_1 = require("@ui/AppShell");
const AuthGuard_1 = require("@ui/AuthGuard");
function DashboardPage() {
    return ((0, jsx_runtime_1.jsx)(AuthGuard_1.AuthGuard, { children: (0, jsx_runtime_1.jsx)(AppShell_1.AppShell, { children: (0, jsx_runtime_1.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8", children: [(0, jsx_runtime_1.jsx)("div", { className: "bg-white dark:bg-neutral-800 rounded-lg shadow p-6", children: "Disciplinas" }), (0, jsx_runtime_1.jsx)("div", { className: "bg-white dark:bg-neutral-800 rounded-lg shadow p-6", children: "Atividades para corrigir" }), (0, jsx_runtime_1.jsx)("div", { className: "bg-white dark:bg-neutral-800 rounded-lg shadow p-6", children: "Pr\u00F3ximas provas" }), (0, jsx_runtime_1.jsx)("div", { className: "bg-white dark:bg-neutral-800 rounded-lg shadow p-6", children: "\u00DAltimos avisos" })] }) }) }));
}
exports.default = DashboardPage;
