import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-neutral-800 border-r border-gray-200 dark:border-neutral-700 flex flex-col">
      <div className="h-16 flex items-center justify-center font-bold text-xl border-b border-gray-200 dark:border-neutral-700">
        LMS
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/dashboard" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Dashboard</Link>
        <Link href="/courses" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Disciplinas</Link>
        <Link href="/assignments" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Atividades</Link>
        <Link href="/exams" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Provas</Link>
        <Link href="/grades" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Notas</Link>
        <Link href="/calendar" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Calendário</Link>
        <Link href="/announcements" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-neutral-700">Avisos</Link>
      </nav>
    </aside>
  );
}
