
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getAnnouncements } from '@utils';


import type { Announcement } from '@utils/api';

export default function AnnouncementsPage() {
  const token = useAuthStore((s: any) => s.token);
  const { data, isLoading, error } = useQuery<Announcement[]>({
    queryKey: ['announcements'],
    queryFn: () => getAnnouncements(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Avisos</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar avisos</div>}
        <ul className="space-y-2">
          {data?.map((announcement: any) => (
            <li key={announcement.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{announcement.title}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{announcement.content}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{announcement.createdAt}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
