import type { Course } from '@utils/api';
import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore, getCourses } from '@utils';

export default function CoursesPage() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading, error } = useQuery<Course[]>({
    queryKey: ['courses'],
    queryFn: () => getCourses(token!),
    enabled: !!token,
  });

  return (
    <AuthGuard>
      <AppShell>
        <h1 className="text-2xl font-bold mb-4">Disciplinas</h1>
        {isLoading && <div>Carregando...</div>}
        {error && <div className="text-red-500">Erro ao carregar cursos</div>}
        <ul className="space-y-2">
          {data?.map((course: any) => (
            <li key={course.id} className="bg-white dark:bg-neutral-800 rounded p-4 shadow">
              <div className="font-semibold">{course.title}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{course.semester}</div>
              <div className="text-xs text-gray-400 dark:text-gray-400">{course.description}</div>
            </li>
          ))}
        </ul>
      </AppShell>
    </AuthGuard>
  );
}
