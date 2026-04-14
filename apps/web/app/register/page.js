"use strict";
'use client';
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const navigation_1 = require("next/navigation");
const react_hook_form_1 = require("react-hook-form");
const zod_1 = require("@hookform/resolvers/zod");
const z = __importStar(require("zod"));
const api_1 = require("../../../packages/utils/api");
const schema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});
function RegisterPage() {
    const router = (0, navigation_1.useRouter)();
    const [error, setError] = (0, react_1.useState)('');
    const { register: reg, handleSubmit, formState } = (0, react_hook_form_1.useForm)({
        resolver: (0, zod_1.zodResolver)(schema),
    });
    const onSubmit = async (data) => {
        setError('');
        try {
            await (0, api_1.register)(data.name, data.email, data.password);
            router.push('/login');
        }
        catch (e) {
            setError(e?.response?.data?.message || 'Erro ao registrar');
        }
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900", children: (0, jsx_runtime_1.jsxs)("form", { onSubmit: handleSubmit(onSubmit), className: "bg-white dark:bg-neutral-800 p-8 rounded shadow w-full max-w-md space-y-6", children: [(0, jsx_runtime_1.jsx)("h1", { className: "text-2xl font-bold mb-4", children: "Criar Conta" }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("label", { className: "block mb-1", children: "Nome" }), (0, jsx_runtime_1.jsx)("input", { type: "text", ...reg('name'), className: "w-full p-2 rounded border" })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("label", { className: "block mb-1", children: "Email" }), (0, jsx_runtime_1.jsx)("input", { type: "email", ...reg('email'), className: "w-full p-2 rounded border" })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("label", { className: "block mb-1", children: "Senha" }), (0, jsx_runtime_1.jsx)("input", { type: "password", ...reg('password'), className: "w-full p-2 rounded border" })] }), error && (0, jsx_runtime_1.jsx)("div", { className: "text-red-500 text-sm", children: error }), (0, jsx_runtime_1.jsx)("button", { type: "submit", className: "w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50", disabled: formState.isSubmitting, children: formState.isSubmitting ? 'Criando...' : 'Criar Conta' })] }) }));
}
exports.default = RegisterPage;
