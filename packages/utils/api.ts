
import axios from 'axios';
import { useAuthStore } from './authStore';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  withCredentials: true,
});

// Interceptor para refresh automático do token JWT
let isRefreshing = false;
let failedQueue: any[] = [];

function processQueue(error: any, token: string | null = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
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
            const r = res as { access_token: string; refresh_token: string };
            localStorage.setItem('lms_token', r.access_token);
            localStorage.setItem('lms_refresh', r.refresh_token);
            processQueue(null, r.access_token);
            isRefreshing = false;
            originalRequest.headers['Authorization'] = `Bearer ${r.access_token}`;
            return api(originalRequest);
          } else {
            processQueue('Invalid refresh response', null);
            isRefreshing = false;
            return Promise.reject('Invalid refresh response');
          }
        } catch (err) {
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
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }
    return Promise.reject(error);
  }
);

export async function login(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
}

export async function register(name: string, email: string, password: string) {
  const res = await api.post('/auth/register', { name, email, password });
  return res.data;
}

export async function me(token: string) {
  const res = await api.get('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function refresh(refreshToken: string) {
  const res = await api.post('/auth/refresh', { refreshToken });
  return res.data;
}


export async function getCourses(token: string) {
  const res = await api.get('/courses', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function createCourse(token: string, data: any) {
  const res = await api.post('/courses', data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function enrollCourse(token: string, courseId: string) {
  const res = await api.post(`/courses/${courseId}/enroll`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
