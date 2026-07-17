import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bolsa de Empleo AI',
  description: 'Plataforma inteligente que orienta a estudiantes y egresados en su insercion laboral mediante IA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster position="top-right" toastOptions={{ duration: 4000, style: { background: '#1f2937', color: '#f9fafb', borderRadius: '10px', fontSize: '14px' }, success: { iconTheme: { primary: '#22c55e', secondary: '#f9fafb' } }, error: { iconTheme: { primary: '#ef4444', secondary: '#f9fafb' } } }} />
        </AuthProvider>
      </body>
    </html>
  );
}
