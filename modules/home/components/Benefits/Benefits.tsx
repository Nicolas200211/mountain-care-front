export const Benefits = () => {
  return (
    <section className="w-full flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {}
        <div className="bg-emerald-50 dark:bg-[#161616] border border-emerald-100 dark:border-white/5 rounded-2xl p-8 shadow-sm dark:shadow-xl flex flex-col items-start gap-4 hover:border-emerald-200 dark:hover:border-emerald-500/30 transition-all duration-300">
          <div className="w-12 h-12 bg-white dark:bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-200 dark:border-emerald-500/20">
            <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Cuidado Natural</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Sin químicos agresivos. Utilizamos ingredientes orgánicos como la qawinca para proteger y nutrir las pieles más sensibles.
          </p>
        </div>

        {}
        <div className="bg-sky-50 dark:bg-[#161616] border border-sky-100 dark:border-white/5 rounded-2xl p-8 shadow-sm dark:shadow-xl flex flex-col items-start gap-4 hover:border-sky-200 dark:hover:border-sky-500/30 transition-all duration-300">
          <div className="w-12 h-12 bg-white dark:bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-200 dark:border-amber-500/20">
            <svg className="w-6 h-6 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Artesanal y Económico</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Procesos elaborados a mano para mantener las propiedades de cada ingrediente, garantizando un bajo costo y alta calidad.
          </p>
        </div>

        {}
        <div className="bg-rose-50 dark:bg-[#161616] border border-rose-100 dark:border-white/5 rounded-2xl p-8 shadow-sm dark:shadow-xl flex flex-col items-start gap-4 hover:border-rose-200 dark:hover:border-rose-500/30 transition-all duration-300">
          <div className="w-12 h-12 bg-white dark:bg-rose-500/10 rounded-xl flex items-center justify-center border border-rose-200 dark:border-rose-500/20">
            <svg className="w-6 h-6 text-rose-600 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Cruelty Free</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Amamos la naturaleza. Todos nuestros productos son veganos y libres de crueldad animal, con empaques reciclables.
          </p>
        </div>

      </div>
    </section>
  );
};
