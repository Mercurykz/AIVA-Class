"use client";
import { useAuthStore } from '@utils';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  // Efetua logout e redireciona
  logout();
  if (typeof window !== 'undefined') {
    router.replace('/login');
  }

  return null;
}
