import type { CalendarEvent } from '@utils/api';
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getCalendar } from '@utils';

export default function CalendarPage() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading, error } = useQuery<CalendarEvent[]>({
    queryKey: ['calendar'],
    queryFn: () => getCalendar(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Calendário</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar eventos</div>}
        <ul className="space-y-2">
          {data?.map((event: any) => (
            <li key={event.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{event.title}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{event.startDate} - {event.endDate}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{event.type}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
