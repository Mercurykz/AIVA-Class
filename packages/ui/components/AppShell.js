"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppShell = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const Sidebar_1 = require("./Sidebar");
const TopNavbar_1 = require("./TopNavbar");
function AppShell({ children }) {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "flex h-screen bg-gray-50 dark:bg-neutral-900", children: [(0, jsx_runtime_1.jsx)(Sidebar_1.Sidebar, {}), (0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col flex-1", children: [(0, jsx_runtime_1.jsx)(TopNavbar_1.TopNavbar, {}), (0, jsx_runtime_1.jsx)("main", { className: "flex-1 overflow-y-auto p-6", children: children })] })] }));
}
exports.AppShell = AppShell;
