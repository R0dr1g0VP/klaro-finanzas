import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { FinanceProvider } from '@/context/FinanceContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Klaro Finanzas | Control Inteligente, Regla 50/30/20 & IA',
  description: 'Aplicación moderna de finanzas personales para auditar fugas de dinero, presupuestar con la regla 50/30/20 y generar diagnósticos con IA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <FinanceProvider>
          {children}
        </FinanceProvider>
      </body>
    </html>
  );
}
