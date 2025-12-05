import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'El blog de Ivo',
  description: 'Un blog minimalista sobre tecnología y desarrollo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow max-w-4xl mx-auto px-6 pt-32 pb-20 w-full">
          {children}
        </main>
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
          <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-bold text-lg text-slate-900 dark:text-white mb-2">El blog de Ivo</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Creado con Next.js & Tailwind CSS.
              </p>
            </div>

            <div className="flex gap-6 text-slate-500 dark:text-slate-400">
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Twitter</a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">GitHub</a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">LinkedIn</a>
            </div>
          </div>
          <div className="max-w-4xl mx-auto px-6 mt-8 text-center text-xs text-slate-400 dark:text-slate-600">
            &copy; {new Date().getFullYear()} El blog de Ivo. Todos los derechos reservados.
          </div>
        </footer>
      </body>
    </html>
  );
}
