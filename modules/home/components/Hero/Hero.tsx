import Link from 'next/link';
import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="w-full">
      <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-8 md:p-16 shadow-xl dark:shadow-2xl overflow-hidden relative">
        {}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/20 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 flex flex-col items-start gap-6">
            <span className="font-mono text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-3 py-1 rounded-md border border-amber-200 dark:border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              CUIDADO 100% NATURAL
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              El poder de la <br /> <span className="text-emerald-600 dark:text-emerald-400">Qawinca</span> en tu piel.
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
              Alternativas saludables y ecológicas a los jabones químicos comerciales. Elaborado artesanalmente con aceite de coco, vitamina E y avena para hidratar hasta las pieles más sensibles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
              <Link
                href="#productos"
                className="font-mono text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-[#0D0D0D] dark:hover:bg-gray-200 px-8 py-4 rounded-xl transition-all duration-300 text-center"
              >
                VER PRODUCTOS
              </Link>
              <Link
                href="/nosotros"
                className="font-mono text-sm font-medium text-gray-700 dark:text-white bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 px-8 py-4 rounded-xl transition-all duration-300 text-center"
              >
                NUESTRA HISTORIA
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full h-[300px] md:h-[400px] bg-gradient-to-br from-amber-50/40 to-emerald-50/40 dark:from-[#161616] dark:to-[#0D0D0D] border border-amber-100/50 dark:border-white/5 rounded-2xl flex items-center justify-center relative overflow-hidden group shadow-inner">
            <Image 
              src="/img/foto-portada-o-marketing.jpeg" 
              alt="Mountain Care Cuidado Natural" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority 
            />
            
            {}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
            
            {}
            <div className="absolute top-8 left-8 bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/10 rounded-lg p-3 shadow-lg flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b]"></div>
              <span className="font-mono text-xs text-gray-600 dark:text-gray-300">PREMIUM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
