import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 md:px-8 pb-8 mt-auto">
      <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-8 shadow-xl dark:shadow-2xl hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">Mountain Care</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
              Alternativas saludables y ecológicas para el cuidado de tu piel. Cosmética artesanal a base de qawinca.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <h4 className="text-sm font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-100 dark:border-emerald-500/20 w-fit">
              ENLACES
            </h4>
            <ul className="flex flex-col md:items-end gap-2">
              <li><Link href="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/productos" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Productos</Link></li>
              <li><Link href="/nosotros" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Nosotros</Link></li>
              <li><Link href="/contacto" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} MOUNTAIN CARE
          </p>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400/70">
            SYS.VER.1.0.0
          </p>
        </div>
      </div>
    </footer>
  );
};
