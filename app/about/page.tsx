export const metadata = {
    title: 'Sobre Mí | El blog de Ivo',
    description: 'Conoce más sobre Ivo.',
};

export default function AboutPage() {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Sobre Mí</h1>
                <p className="text-xl text-slate-600 dark:text-slate-400">
                    Desarrollador, entusiasta de la tecnología y creador.
                </p>
            </div>

            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <p>
                    ¡Hola! Soy <strong>Ivo</strong>. Bienvenido a mi rincón en internet.
                </p>
                <p>
                    Este blog es un experimento para explorar nuevas tecnologías como <strong>Next.js</strong> y <strong>Tailwind CSS</strong>,
                    y al mismo tiempo compartir mis aprendizajes y pensamientos sobre el desarrollo de software.
                </p>
                <h3>¿Qué encontrarás aquí?</h3>
                <ul>
                    <li>Tutoriales de desarrollo web.</li>
                    <li>Reflexiones sobre diseño y experiencia de usuario.</li>
                    <li>Experimentos con código y nuevas herramientas.</li>
                </ul>
                <p>
                    Mi objetivo es mantener las cosas simples, funcionales y estéticamente agradables.
                    Creo firmemente que menos es más cuando se trata de diseño web.
                </p>
                <blockquote>
                    "La simplicidad es la máxima sofisticación." - Leonardo da Vinci
                </blockquote>
            </div>
        </div>
    );
}
