import { X, CheckCircle2, Sprout } from 'lucide-react';
import Image from 'next/image';
import { Product } from '../../../home/mocks/Products.mock';
import { useEffect } from 'react';
import { useCart } from '../../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-6">
      {}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {}
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 max-h-[90vh]">
        
        {}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-black/20 hover:bg-black/40 md:bg-gray-100 md:hover:bg-gray-200 dark:md:bg-white/5 dark:md:hover:bg-white/10 rounded-full text-white md:text-gray-600 dark:md:text-gray-400 transition-all shadow-sm md:shadow-none"
        >
          <X className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {}
        <div className="w-full md:w-2/5 h-64 md:h-auto relative bg-gray-50 dark:bg-[#0D0D0D]">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
          {}
          <div className="hidden md:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white dark:from-[#111111] to-transparent z-10 pointer-events-none"></div>
        </div>

        {}
        <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto custom-scrollbar relative">

          {}
          <div className="mb-6 mt-2 md:mt-6 pr-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded border border-emerald-200 dark:border-emerald-500/20">
                {product.id}
              </span>
              {product.status === 'LOW_STOCK' && (
                <span className="font-mono text-xs text-amber-600 dark:text-amber-400">Pocas Unidades</span>
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-2">
              {product.name}
            </h2>
            <p className="text-2xl font-mono text-amber-600 dark:text-amber-400 font-bold">
              S/ {product.price.toFixed(2)}
            </p>
          </div>

          {}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-500" />
              Filosofía Botánica
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {product.fullDescription || product.description}
            </p>
          </div>

          {}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm tracking-wide uppercase">Ingredientes Activos</h4>
                <ul className="flex flex-col gap-2">
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {}
            {product.usage && (
              <div className="bg-amber-50/50 dark:bg-amber-500/5 p-4 rounded-2xl border border-amber-100 dark:border-amber-500/10">
                <h4 className="font-semibold text-amber-900 dark:text-amber-500 mb-3 text-sm tracking-wide uppercase">Modo de Uso</h4>
                <p className="text-sm text-amber-800/80 dark:text-amber-200/70 leading-relaxed">
                  {product.usage}
                </p>
              </div>
            )}
          </div>

          {}
          <div className="pt-6 border-t border-gray-100 dark:border-white/10 flex gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={product.status === 'SOLD_OUT'}
              className={`flex-1 font-mono text-sm font-bold py-4 rounded-xl transition-all duration-300 border shadow-lg ${
                product.status === 'SOLD_OUT' 
                  ? 'bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-600 border-transparent cursor-not-allowed shadow-none'
                  : 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 hover:border-amber-600 dark:hover:bg-amber-400 dark:hover:border-amber-400'
              }`}
            >
              {product.status === 'SOLD_OUT' ? 'AGOTADO' : 'AÑADIR A LA BOLSA'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
