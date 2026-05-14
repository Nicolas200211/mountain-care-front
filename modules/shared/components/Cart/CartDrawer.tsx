"use client";

import { useCart } from '../../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const router = useRouter();


  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  return (
    <div className="fixed inset-0 z-[2000] flex justify-end">
      {}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {}
      <div className="relative w-full max-w-md bg-white dark:bg-[#111111] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10">
          <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            Tu Bolsa
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 opacity-50">
              <ShoppingBag className="w-16 h-16 text-gray-300 dark:text-gray-600" />
              <p className="text-gray-500 dark:text-gray-400">Tu bolsa está vacía.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
              >
                Seguir Explorando
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 group">
                  {}
                  <div className="relative w-24 h-24 bg-gray-50 dark:bg-[#0D0D0D] rounded-xl overflow-hidden shrink-0 border border-gray-100 dark:border-white/5 p-2">
                    <Image 
                      src={item.product.imageUrl} 
                      alt={item.product.name}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  
                  {}
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
                        {item.product.name}
                      </h3>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-rose-500 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-end justify-between mt-2">
                      <div className="flex items-center gap-3 bg-gray-100 dark:bg-white/5 rounded-lg p-1 border border-gray-200 dark:border-white/5">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-white dark:hover:bg-white/10 rounded-md transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-white dark:hover:bg-white/10 rounded-md transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <p className="font-mono font-bold text-amber-600 dark:text-amber-400">
                        S/ {(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {}
        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 dark:border-white/10 bg-gray-50/50 dark:bg-[#161616]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 dark:text-gray-400">Total Estimado</span>
              <span className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                S/ {totalPrice.toFixed(2)}
              </span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 group"
            >
              PROCEDER AL PAGO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
