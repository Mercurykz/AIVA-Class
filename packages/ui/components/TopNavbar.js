"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TopNavbar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
function TopNavbar() {
    return ((0, jsx_runtime_1.jsxs)("header", { className: "h-16 bg-white dark:bg-neutral-900 border-b border-gray-200 dark:border-neutral-700 flex items-center px-6 justify-between", children: [(0, jsx_runtime_1.jsx)("div", { className: "font-semibold text-lg", children: "Painel" }), (0, jsx_runtime_1.jsx)("div", { className: "flex items-center gap-4", children: (0, jsx_runtime_1.jsx)("button", { className: "rounded-full w-8 h-8 bg-gray-200 dark:bg-neutral-700" }) })] }));
}
exports.TopNavbar = TopNavbar;
