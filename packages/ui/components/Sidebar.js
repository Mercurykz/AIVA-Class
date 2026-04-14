"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sidebar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const link_1 = __importDefault(require("next/link"));
function Sidebar() {
    return ((0, jsx_runtime_1.jsxs)("aside", { className: "w-64 bg-white dark:bg-neutral-800 border-r border-gray-200 dark:border-neutral-700 flex flex-col", children: [(0, jsx_runtime_1.jsx)("div", { className: "h-16 flex items-center justify-center font-bold text-xl border-b border-gray-200 dark:border-neutral-700", children: "LMS" }), (0, jsx_runtime_1.jsxs)("nav", { className: "flex-1 p-4 space-y-2", children: [(0, jsx_runtime_1.jsx)(link_1.default, { href: "/dashboard", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Dashboard" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/courses", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Disciplinas" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/assignments", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Atividades" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/exams", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Provas" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/grades", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Notas" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/calendar", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Calend\u00E1rio" }), (0, jsx_runtime_1.jsx)(link_1.default, { href: "/announcements", className: "block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700", children: "Avisos" })] })] }));
}
exports.Sidebar = Sidebar;
