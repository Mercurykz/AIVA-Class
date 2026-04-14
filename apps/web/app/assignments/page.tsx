import type { Assignment } from '@utils/api';
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getAssignments } from '@utils';

export default function AssignmentsPage() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading, error } = useQuery<Assignment[]>({
    queryKey: ['assignments'],
    queryFn: () => getAssignments(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Atividades</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar atividades</div>}
        <ul className="space-y-2">
          {data?.map((assignment: any) => (
            <li key={assignment.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{assignment.title}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{assignment.dueDate}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{assignment.description}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
