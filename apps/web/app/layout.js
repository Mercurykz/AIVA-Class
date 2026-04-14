"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
require("./globals.css");
const google_1 = require("next/font/google");
const react_query_1 = require("@tanstack/react-query");
const ui_1 = require("@shadcn/ui");
const auth_provider_1 = require("./auth-provider");
const inter = (0, google_1.Inter)({ subsets: ['latin'] });
const queryClient = new react_query_1.QueryClient();
exports.metadata = {
    title: 'LMS Enterprise',
    description: 'Plataforma LMS estilo Blackboard/Moodle',
};
function RootLayout({ children }) {
    return ((0, jsx_runtime_1.jsx)("html", { lang: "pt-BR", className: "dark", children: (0, jsx_runtime_1.jsx)("body", { className: inter.className, children: (0, jsx_runtime_1.jsxs)(react_query_1.QueryClientProvider, { client: queryClient, children: [(0, jsx_runtime_1.jsx)(auth_provider_1.AuthProvider, { children: children }), (0, jsx_runtime_1.jsx)(ui_1.Toaster, {})] }) }) }));
}
exports.default = RootLayout;
