"use client";

import { useCart } from '../../shared/context/CartContext';
import Image from 'next/image';
import { ShieldCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';

export const OrderSummary = () => {
  const { items, totalPrice } = useCart();
  


  const [savedItems, setSavedItems] = useState(items);
  const [savedTotal, setSavedTotal] = useState(totalPrice);

  useEffect(() => {
    if (items.length > 0) {
      setSavedItems(items);
      setSavedTotal(totalPrice);
    }
  }, [items, totalPrice]);

  const displayItems = items.length > 0 ? items : savedItems;
  const displayTotal = items.length > 0 ? totalPrice : savedTotal;

  const envios = 15.00;
  const totalFinal = displayTotal + (displayItems.length > 0 ? envios : 0);

  return (
    <div className="bg-gray-50 dark:bg-[#111111] p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-white/10 sticky top-24 transition-all duration-500">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Resumen del Pedido</h2>
      
      {}
      <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
        {displayItems.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">Tu bolsa está vacía.</p>
        ) : (
          displayItems.map((item) => (
            <div key={item.product.id} className="flex gap-4 items-center">
              <div className="relative w-16 h-16 bg-white dark:bg-[#161616] rounded-xl overflow-hidden shrink-0 border border-gray-100 dark:border-white/5">
                <Image 
                  src={item.product.imageUrl} 
                  alt={item.product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                <div className="absolute -top-2 -right-2 bg-amber-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full z-10 shadow-sm">
                  {item.quantity}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white text-xs line-clamp-2">
                  {item.product.name}
                </h3>
              </div>
              <p className="font-mono font-bold text-gray-900 dark:text-white text-sm">
                S/ {(item.product.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="h-px w-full bg-gray-200 dark:bg-white/10 mb-6"></div>

      {}
      <div className="flex flex-col gap-3 text-sm mb-6">
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Subtotal</span>
          <span className="font-mono">S/ {displayTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Envío Estimado</span>
          <span className="font-mono">{displayItems.length > 0 ? `S/ ${envios.toFixed(2)}` : 'S/ 0.00'}</span>
        </div>
      </div>

      <div className="h-px w-full bg-gray-200 dark:bg-white/10 mb-6"></div>

      <div className="flex justify-between items-center mb-8">
        <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
        <span className="text-2xl font-mono font-bold text-amber-600 dark:text-amber-400">
          S/ {totalFinal.toFixed(2)}
        </span>
      </div>

      {}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-[#161616] p-3 rounded-xl border border-gray-100 dark:border-white/5 transition-all hover:border-emerald-500/30">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <span>Pago Seguro Encriptado (SSL 256-bit)</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-[#161616] p-3 rounded-xl border border-gray-100 dark:border-white/5 transition-all hover:border-amber-500/30">
          <Truck className="w-5 h-5 text-amber-500" />
          <span>Envío a todo el Perú (24 - 48h)</span>
        </div>
      </div>
    </div>
  );
};
