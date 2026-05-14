import { X, Quote, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { Product } from '../../../home/mocks/Products.mock';
import { useEffect } from 'react';
import { useCart } from '../../context/CartContext';

export interface CommunityPost {
  src: string;
  alt: string;
  personName: string;
  quote: string;
  product: Product;
}

interface CommunityModalProps {
  post: CommunityPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CommunityModal = ({ post, isOpen, onClose }: CommunityModalProps) => {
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

  if (!isOpen || !post) return null;

  const handleAddToCart = () => {
    addToCart(post.product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-6">
      {}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity"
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
        <div className="w-full md:w-1/2 h-72 md:h-auto relative bg-gray-900">
          <Image 
            src={post.src} 
            alt={post.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 drop-shadow-md">
              {post.personName}
            </h2>
            <span className="text-white/80 text-sm font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Cliente Verificada
            </span>
          </div>
        </div>

        {}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto custom-scrollbar bg-gray-50 dark:bg-[#0D0D0D]">
          
          <div className="mt-2 md:mt-8">
            {}
            <div className="mb-8 relative pr-4">
              <Quote className="w-10 h-10 text-amber-500/20 dark:text-amber-500/10 absolute -top-2 -left-2" />
              <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 font-medium italic relative z-10 pl-6 leading-relaxed">
                {post.quote}
              </p>
            </div>

            <div className="h-px w-full bg-gray-200 dark:bg-white/10 mb-8"></div>

            {}
            <div>
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-4">
                Rutina Utilizada
              </h3>
              
              <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-4 flex gap-4 items-center shadow-sm hover:border-amber-300 dark:hover:border-amber-500/30 transition-all group">
                {}
                <div className="relative w-20 h-20 bg-gray-50 dark:bg-[#0D0D0D] rounded-xl overflow-hidden shrink-0 border border-gray-100 dark:border-white/5">
                  <Image 
                    src={post.product.imageUrl}
                    alt={post.product.name}
                    fill
                    sizes="80px"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {}
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white line-clamp-1 mb-1">
                    {post.product.name}
                  </h4>
                  <p className="font-mono font-bold text-amber-600 dark:text-amber-400 text-sm mb-2">
                    S/ {post.product.price.toFixed(2)}
                  </p>
                  <button 
                    onClick={handleAddToCart}
                    disabled={post.product.status === 'SOLD_OUT'}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      post.product.status === 'SOLD_OUT'
                        ? 'bg-gray-100 dark:bg-white/5 text-gray-400 cursor-not-allowed'
                        : 'bg-amber-500 hover:bg-amber-600 text-white shadow-md'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {post.product.status === 'SOLD_OUT' ? 'Agotado' : 'Añadir'}
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
