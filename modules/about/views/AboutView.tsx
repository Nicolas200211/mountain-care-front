import Image from 'next/image';
import { Droplet, Wheat, Sparkles } from 'lucide-react';

export const AboutView = () => {
  return (
    <div className="w-full max-w-5xl mx-auto py-8 fade-in flex flex-col gap-12">
      <div className="text-center mb-4">
        <span className="font-mono text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-100 dark:border-emerald-500/20 mb-6 inline-block">
          NUESTRA FILOSOFÍA
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
          La naturaleza como <br /> principal ingrediente.
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Nacimos para solucionar un problema real: el uso excesivo de jabones químicos comerciales que resecan y dañan la piel. 
          En Mountain Care, creamos alternativas saludables, accesibles y ecológicas.
        </p>
      </div>

      {}
      <div className="w-full bg-emerald-50 dark:bg-[#161616] border border-emerald-100 dark:border-white/5 rounded-3xl p-8 md:p-12 shadow-xl dark:shadow-2xl flex flex-col gap-10">
        <div className="w-full flex flex-col gap-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight text-center md:text-left">El Poder de la Qawinca</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center md:text-left">
            La qawinca es nuestro ingrediente estrella. Una planta conocida por sus excepcionales propiedades cicatrizantes, hidratantes y purificadoras. Al combinarse con elementos botánicos, logramos una sinergia perfecta que nutre la piel en profundidad sin usar químicos agresivos.
          </p>
          <ul className="mt-4 flex flex-col sm:flex-row justify-center md:justify-start gap-4 sm:gap-8">
            <li className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 dark:text-gray-300 font-medium">
              <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Hidratación profunda
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 dark:text-gray-300 font-medium">
              <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Libre de químicos
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2 text-gray-700 dark:text-gray-300 font-medium">
              <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              100% Ecológica
            </li>
          </ul>
        </div>
        
        {}
        <div className="w-full bg-white dark:bg-[#0D0D0D] border border-emerald-200 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-inner relative overflow-hidden group p-4 md:p-8">
           <Image 
             src="/img/Imagen2.jpg"
             alt="Poder de la Qawinca"
             width={800}
             height={500}
             className="w-full max-w-3xl h-auto object-contain rounded-xl transition-transform duration-700 group-hover:scale-[1.02] shadow-sm"
           />
        </div>
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-md hover:border-gray-300 dark:hover:border-white/20 transition-all">
          <div className="w-10 h-10 bg-amber-50 dark:bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 text-amber-600 dark:text-amber-500">
             <Droplet className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Aceite de Coco</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Nutre intensamente y forma una barrera protectora natural que retiene la humedad en tu piel.</p>
        </div>
        <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-md hover:border-gray-300 dark:hover:border-white/20 transition-all">
          <div className="w-10 h-10 bg-yellow-50 dark:bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4 text-yellow-600 dark:text-yellow-500">
             <Wheat className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Avena Quaker</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Exfoliante suave y calmante por excelencia. Alivia la irritación y mejora la textura de pieles secas.</p>
        </div>
        <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-md hover:border-gray-300 dark:hover:border-white/20 transition-all">
          <div className="w-10 h-10 bg-orange-50 dark:bg-orange-500/10 rounded-lg flex items-center justify-center mb-4 text-orange-600 dark:text-orange-500">
             <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Vitamina E</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Potente antioxidante que protege las células de tu rostro contra el envejecimiento prematuro.</p>
        </div>
      </div>
    </div>
  );
};
