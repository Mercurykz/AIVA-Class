'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { register } from '@utils/api';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const { register: reg, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      await register(data.name, data.email, data.password);
      router.push('/login');
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Erro ao registrar');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-neutral-800 p-8 rounded shadow w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold mb-4">Criar Conta</h1>
        <div>
          <label className="block mb-1">Nome</label>
          <input type="text" {...reg('name')} className="w-full p-2 rounded border" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" {...reg('email')} className="w-full p-2 rounded border" />
        </div>
        <div>
          <label className="block mb-1">Senha</label>
          <input type="password" {...reg('password')} className="w-full p-2 rounded border" />
        </div>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? 'Criando...' : 'Criar Conta'}
        </button>
      </form>
    </div>
  );
}
