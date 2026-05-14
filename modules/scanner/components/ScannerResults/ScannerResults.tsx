"use client";

import { useMemo } from "react";
import { mockFeaturedProducts } from "../../../home/mocks/Products.mock";

interface ScannerResultsProps {
  onReset: () => void;
}

export const ScannerResults = ({ onReset }: ScannerResultsProps) => {

  const result = useMemo(() => {
    const skinTypes = [
      { type: "Piel Seca", tag: "Hidratación", desc: "Se detectaron niveles bajos de humedad en la capa epidérmica." },
      { type: "Piel Madura", tag: "Anti-edad", desc: "Se detectó disminución de colágeno y finas líneas de expresión." },
      { type: "Piel Expuesta", tag: "Protección", desc: "Se detectaron signos de daño ambiental o exposición solar." }
    ];
    return skinTypes[Math.floor(Math.random() * skinTypes.length)];
  }, []);


  const recommendedProducts = mockFeaturedProducts.filter(p => p.tags.includes(result.tag));

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-4xl mx-auto animate-in fade-in zoom-in duration-500">
      
      {}
      <div className="w-full bg-white dark:bg-[#161616] border border-emerald-200 dark:border-emerald-500/20 rounded-2xl p-8 shadow-xl dark:shadow-2xl relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-emerald-500 rounded-b-full shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
        
        <h2 className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-2">Diagnóstico IA</h2>
        <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{result.type}</h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-8">
          {result.desc}
        </p>

        <button
          onClick={onReset}
          className="font-mono text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors underline underline-offset-4"
        >
          REPETIR ESCANEO
        </button>
      </div>

      {}
      <div className="w-full">
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Tu Rutina Recomendada</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedProducts.map(product => (
            <div 
              key={product.id}
              className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-md dark:shadow-xl hover:border-emerald-500/30 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded border border-emerald-100 dark:border-emerald-500/20">
                  MATCH 98%
                </span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{product.name}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-1 line-clamp-3">
                {product.description}
              </p>
              <button className="w-full font-mono text-sm font-medium py-3 rounded-xl bg-gray-900 text-white dark:bg-white/5 dark:text-white hover:bg-emerald-600 dark:hover:bg-emerald-500/20 transition-all border border-transparent dark:border-white/10 dark:hover:border-emerald-500/30">
                AÑADIR AL CARRITO
              </button>
            </div>
          ))}
          {recommendedProducts.length === 0 && (
             <div className="col-span-full text-center text-gray-500 dark:text-gray-400">
               No encontramos una crema específica en el catálogo para este tipo de piel actualmente.
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
