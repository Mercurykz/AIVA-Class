import type { Exam } from '@utils/api';
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getExams } from '@utils';

export default function ExamsPage() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading, error } = useQuery<Exam[]>({
    queryKey: ['exams'],
    queryFn: () => getExams(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Provas</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar provas</div>}
        <ul className="space-y-2">
          {data?.map((exam: any) => (
            <li key={exam.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{exam.title}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{exam.availableFrom} - {exam.availableUntil}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{exam.description}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
