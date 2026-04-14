export function TopNavbar() {
  return (
    <header className="h-16 bg-white dark:bg-neutral-900 border-b border-gray-200 dark:border-neutral-700 flex items-center px-6 justify-between">
      <div className="font-semibold text-lg">Painel</div>
      <div className="flex items-center gap-4">
        {/* Avatar, notificações, etc. */}
        <button className="rounded-full w-8 h-8 bg-gray-200 dark:bg-neutral-700" aria-label="Abrir menu do usuário">
          <span className="sr-only">Abrir menu do usuário</span>
        </button>
      </div>
    </header>
  );
}
