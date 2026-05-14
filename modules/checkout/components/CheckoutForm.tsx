"use client";

import { useCart } from '../../shared/context/CartContext';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export const CheckoutForm = () => {
  const { items, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);


  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');


  const emailError = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const nameError = name.length > 0 && name.trim().length < 2;
  const lastNameError = lastName.length > 0 && lastName.trim().length < 2;
  const addressError = address.length > 0 && address.trim().length < 5;
  const cityError = city.length > 0 && city.trim().length < 3;
  const phoneError = phone.length > 0 && phone.replace(/\D/g, '').length < 9;
  
  const cardError = cardNumber.length > 0 && cardNumber.replace(/\D/g, '').length < 16;
  const expiryError = expiry.length > 0 && expiry.length < 5;
  const cvcError = cvc.length > 0 && cvc.length < 3;


  const isFormValid = 
    items.length > 0 && 
    !isSubmitting &&
    email.length > 0 && !emailError &&
    name.trim().length >= 2 &&
    lastName.trim().length >= 2 &&
    phone.replace(/\D/g, '').length === 9 &&
    address.trim().length >= 5 &&
    city.trim().length >= 3 &&
    cardNumber.replace(/\D/g, '').length === 16 &&
    expiry.length === 5 &&
    cvc.length >= 3;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 9) {
      const formatted = val.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
      setPhone(formatted);
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 16) {
      const formatted = val.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length <= 4) {
      if (val.length >= 2) {
        const month = parseInt(val.substring(0, 2), 10);
        if (month > 12) val = '12' + val.substring(2);
        if (month === 0) val = '01' + val.substring(2);
      }
      const formatted = val.length > 2 ? `${val.substring(0, 2)}/${val.substring(2)}` : val;
      setExpiry(formatted);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 4) {
      setCvc(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-gray-50 dark:bg-[#111111] rounded-3xl border border-emerald-100 dark:border-emerald-900/30">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">¡Orden Confirmada!</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">
          Hemos recibido tu pedido. En breve recibirás un correo con los detalles del envío y el número de seguimiento. Gracias por elegir Mountain Care.
        </p>
        <Link 
          href="/productos"
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg"
        >
          Volver a la Tienda
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      
      {}
      <section>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">1. Información de Contacto</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Correo Electrónico *</label>
            <input required type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all ${emailError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} placeholder="tucorreo@ejemplo.com" />
            {emailError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Correo inválido.
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Nombres *</label>
            <input required type="text" id="name" value={name} onChange={e => setName(e.target.value)} className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all ${nameError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
            {nameError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Mínimo 2 letras.
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lastName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Apellidos *</label>
            <input required type="text" id="lastName" value={lastName} onChange={e => setLastName(e.target.value)} className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all ${lastNameError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
            {lastNameError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Mínimo 2 letras.
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Teléfono (9 dígitos) *</label>
            <input required type="tel" id="phone" value={phone} onChange={handlePhoneChange} placeholder="999 999 999" className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all font-mono ${phoneError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
            {phoneError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Faltan {9 - phone.replace(/\D/g, '').length} dígitos.
              </span>
            )}
          </div>
        </div>
      </section>

      {}
      <section>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">2. Dirección de Envío</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="address" className="text-sm font-medium text-gray-700 dark:text-gray-300">Dirección Completa *</label>
            <input required type="text" id="address" value={address} onChange={e => setAddress(e.target.value)} className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all ${addressError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} placeholder="Av. Principal 123, Dpto 401" />
            {addressError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Mínimo 5 letras.
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="city" className="text-sm font-medium text-gray-700 dark:text-gray-300">Ciudad / Distrito *</label>
            <input required type="text" id="city" value={city} onChange={e => setCity(e.target.value)} className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none transition-all ${cityError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
            {cityError && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1 ml-1 animate-in slide-in-from-top-1">
                <AlertCircle className="w-3.5 h-3.5" /> Ciudad inválida.
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="zip" className="text-sm font-medium text-gray-700 dark:text-gray-300">Código Postal (Opcional)</label>
            <input type="text" id="zip" value={zip} onChange={e => setZip(e.target.value)} className="w-full bg-white dark:bg-[#161616] border border-gray-300 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all" />
          </div>
        </div>
      </section>

      {}
      <section>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">3. Método de Pago</h2>
        <div className="bg-gray-50 dark:bg-[#111111] p-4 rounded-xl border border-amber-200 dark:border-amber-500/20 mb-4">
          <div className="flex items-center gap-3">
            <input type="radio" id="card" name="payment" defaultChecked className="w-4 h-4 text-amber-500 focus:ring-amber-500" />
            <label htmlFor="card" className="font-semibold text-gray-900 dark:text-white">Tarjeta de Crédito o Débito</label>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 pl-7">
            <div className="col-span-2 flex flex-col gap-1.5">
              <input required type="text" value={cardNumber} onChange={handleCardNumberChange} placeholder="Número de Tarjeta (16 dígitos)" className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition-all font-mono tracking-widest ${cardError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
              {cardError && (
                <span className="text-xs text-rose-500 font-medium flex items-center gap-1 ml-1 animate-in slide-in-from-top-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Faltan {16 - cardNumber.replace(/\D/g, '').length} dígitos.
                </span>
              )}
            </div>
            
            <div className="flex flex-col gap-1.5">
              <input required type="text" value={expiry} onChange={handleExpiryChange} placeholder="MM/YY" className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition-all font-mono ${expiryError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
              {expiryError && (
                <span className="text-xs text-rose-500 font-medium flex items-center gap-1 ml-1 animate-in slide-in-from-top-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Fecha inválida.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <input required type="text" value={cvc} onChange={handleCvcChange} placeholder="CVC (3-4 dígitos)" className={`w-full bg-white dark:bg-[#161616] border rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition-all font-mono ${cvcError ? 'border-rose-500 focus:ring-2 focus:ring-rose-500' : 'border-gray-300 dark:border-white/10 focus:ring-2 focus:ring-amber-500'}`} />
              {cvcError && (
                <span className="text-xs text-rose-500 font-medium flex items-center gap-1 ml-1 animate-in slide-in-from-top-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Faltan {3 - cvc.length} dígitos.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <button 
        type="submit"
        disabled={!isFormValid}
        className={`w-full text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg text-lg ${
          (!isFormValid)
            ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed shadow-none' 
            : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20 group'
        }`}
      >
        {isSubmitting ? (
          <span className="animate-pulse">Procesando pago seguro...</span>
        ) : (
          <>
            COMPLETAR ORDEN DE S/ {items.reduce((a,b) => a + (b.product.price * b.quantity), 15).toFixed(2)}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

    </form>
  );
};
