'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { login } from '@utils/api';
import { useAuthStore } from '@utils/authStore';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const setToken = useAuthStore((s) => s.setToken);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      const res = await login(data.email, data.password);
      setToken(res.access_token);
      router.push('/dashboard');
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Erro ao fazer login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-neutral-800 p-8 rounded shadow w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold mb-4">Entrar</h1>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" {...register('email')} className="w-full p-2 rounded border" />
        </div>
        <div>
          <label className="block mb-1">Senha</label>
          <input type="password" {...register('password')} className="w-full p-2 rounded border" />
        </div>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
