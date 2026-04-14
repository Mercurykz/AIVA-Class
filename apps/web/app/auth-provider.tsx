'use client';
import { useEffect } from 'react';
import { useAuthStore } from '@utils/authStore';
import { me } from '@utils/api';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);
  const restore = useAuthStore((s) => s.restore);

  useEffect(() => {
    restore();
  }, [restore]);

  useEffect(() => {
    if (token) {
      me(token)
        .then((user) => setUser(user))
        .catch(() => setUser(null));
    }
  }, [token, setUser]);

  return <>{children}</>;
}
