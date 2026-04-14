"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCourses = exports.refresh = exports.me = exports.register = exports.login = exports.api = exports.getAssignments = exports.getExams = exports.getGrades = exports.getCalendar = exports.getAnnouncements = void 0;
async function getAnnouncements(token) {
    const res = await exports.api.get('/announcements', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getAnnouncements = getAnnouncements;
async function getCalendar(token) {
    const res = await exports.api.get('/calendar', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getCalendar = getCalendar;
async function getGrades(token) {
    const res = await exports.api.get('/grades', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getGrades = getGrades;
async function getExams(token) {
    const res = await exports.api.get('/exams', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getExams = getExams;
async function getAssignments(token) {
    const res = await exports.api.get('/assignments', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getAssignments = getAssignments;
const axios_1 = __importDefault(require("axios"));
exports.api = axios_1.default.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    withCredentials: true,
});
// ...manter apenas uma definição de cada função e variável, removendo duplicatas...
// Interceptor para refresh automático do token JWT
let isRefreshing = false;
let failedQueue = [];
function processQueue(error, token = null) {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        }
        else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
}
exports.api.interceptors.response.use((response) => response, async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        const refreshToken = localStorage.getItem('lms_refresh');
        if (!isRefreshing) {
            isRefreshing = true;
            try {
                const res = await refresh(refreshToken || '');
                // Type guard for res
                if (typeof res === 'object' && res !== null && 'access_token' in res && 'refresh_token' in res) {
                    const r = res;
                    localStorage.setItem('lms_token', r.access_token);
                    localStorage.setItem('lms_refresh', r.refresh_token);
                    processQueue(null, r.access_token);
                    isRefreshing = false;
                    originalRequest.headers['Authorization'] = `Bearer ${r.access_token}`;
                    return (0, exports.api)(originalRequest);
                }
                else {
                    processQueue('Invalid refresh response', null);
                    isRefreshing = false;
                    return Promise.reject('Invalid refresh response');
                }
            }
            catch (err) {
                processQueue(err, null);
                isRefreshing = false;
                // logout
                localStorage.removeItem('lms_token');
                localStorage.removeItem('lms_refresh');
                window.location.href = '/login';
                return Promise.reject(err);
            }
        }
        return new Promise(function (resolve, reject) {
            failedQueue.push({ resolve, reject });
        })
            .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return (0, exports.api)(originalRequest);
        })
            .catch((err) => Promise.reject(err));
    }
    return Promise.reject(error);
});
async function login(email, password) {
    const res = await exports.api.post('/auth/login', { email, password });
    return res.data;
}
exports.login = login;
async function register(name, email, password) {
    const res = await exports.api.post('/auth/register', { name, email, password });
    return res.data;
}
exports.register = register;
async function me(token) {
    const res = await exports.api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.me = me;
async function refresh(refreshToken) {
    const res = await exports.api.post('/auth/refresh', { refreshToken });
    return res.data;
}
exports.refresh = refresh;
async function getCourses(token) {
    const res = await exports.api.get('/courses', {
        headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
}
exports.getCourses = getCourses;
