import type { Grade } from '@utils/api';
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getGrades } from '@utils';

export default function GradesPage() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading, error } = useQuery<Grade[]>({
    queryKey: ['grades'],
    queryFn: () => getGrades(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Notas</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar notas</div>}
        <ul className="space-y-2">
          {data?.map((grade: any) => (
            <li key={grade.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{grade.courseTitle}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{grade.score} / {grade.weight}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{grade.sourceType}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
