import { AppShell } from '@ui/AppShell';
import { AuthGuard } from '@ui/AuthGuard';

export default function DashboardPage() {

    <AuthGuard>
      <AppShell>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {/* Estatísticas rápidas, cards de disciplinas, etc. */}
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">Disciplinas</div>
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">Atividades para corrigir</div>
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">Próximas provas</div>
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow p-6">Últimos avisos</div>
        </div>
        {/* Calendário, feed, etc. */}
      </AppShell>
    </AuthGuard>
  );
}
