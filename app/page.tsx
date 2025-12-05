import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="py-12 md:py-20 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-sm font-medium">
          👋 Bienvenido a mi espacio digital
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          El blog de Ivo <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Ideas, código y tecnología.
          </span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Un espacio minimalista donde comparto mi viaje en el desarrollo web, diseño y tecnología. Construido para ser rápido y claro.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/posts"
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95"
          >
            Leer Posts
          </Link>
          <Link
            href="/about"
            className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all hover:shadow-md active:scale-95"
          >
            Sobre Mí
          </Link>
        </div>
      </section>

      <section className="border-t border-slate-200 dark:border-slate-800 pt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Últimos Posts</h2>
            <p className="text-slate-500 dark:text-slate-400">Recién salidos del editor.</p>
          </div>
          <Link href="/posts" className="hidden md:flex items-center text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
            Ver todos los posts
            <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-8 text-center border border-dashed border-slate-300 dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400 mb-4">Revisá la sección de posts para ver qué hay de nuevo.</p>
          <Link href="/posts" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
            Ir a Posts &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
