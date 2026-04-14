import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AuthProvider } from './auth-provider';

const inter = Inter({ subsets: ['latin'] });
const queryClient = new QueryClient();

export const metadata: Metadata = {
  title: 'LMS Enterprise',
  description: 'Plataforma LMS estilo Blackboard/Moodle',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {children}
          </AuthProvider>

        </QueryClientProvider>
      </body>
    </html>
  );
}
