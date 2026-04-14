"use client";
import { useAuthStore } from '../../utils/dist/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s: any) => s.token);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.replace('/login');
    }
  }, [token, router]);

  if (!token) return null;
  return <>{children}</>;
}
