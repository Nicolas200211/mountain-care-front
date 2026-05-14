"use client";

import { CheckoutForm } from '../components/CheckoutForm';
import { OrderSummary } from '../components/OrderSummary';
import { ShieldCheck } from 'lucide-react';

export const CheckoutView = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      {}
      <div className="flex flex-col items-center text-center gap-2 mb-12">
        <span className="font-mono text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-3 py-1 rounded-md border border-amber-200 dark:border-amber-500/20 inline-block mb-2">
          PAGO SEGURO
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center justify-center gap-3">
          Completar Orden
          <ShieldCheck className="w-8 h-8 text-emerald-500 hidden sm:block" />
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Estás a un paso de recibir tu rutina botánica en casa.
        </p>
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {}
        <div className="lg:col-span-7">
          <CheckoutForm />
        </div>

        {}
        <div className="lg:col-span-5 relative">
          <OrderSummary />
        </div>

      </div>
    </div>
  );
};
