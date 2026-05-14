"use client";

import { useState } from 'react';

export const ContactView = () => {
  const [name, setName] = useState('');
  const [product, setProduct] = useState('Consulta General');
  const [message, setMessage] = useState('');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;


    const text = `Hola Mountain Care, soy *${name.trim()}*.\n\n` +
                 `Me interesa consultar sobre: *${product}*\n\n` +
                 `Mensaje: ${message.trim()}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/51910111471?text=${encodedText}`;
    

    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-8 fade-in">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
          Hablemos de tu piel.
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          ¿Tienes dudas sobre la qawinca o quieres hacer un pedido directo? Escríbenos por cualquiera de nuestros canales oficiales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {}
        <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-3xl p-8 md:p-10 shadow-xl dark:shadow-2xl flex flex-col gap-8 h-full">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Canales de Atención</h2>
            <p className="text-gray-500 dark:text-gray-400">Te respondemos rápido, como debe ser.</p>
          </div>

          <div className="flex flex-col gap-4">
            <a href="https://wa.me/51910111471?text=Hola,%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20Mountain%20Care" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-[#0D0D0D] rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">WhatsApp (+51 910 111 471)</h3>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">Ventas directas y envíos</p>
              </div>
            </a>

            <a href="https://www.facebook.com/profile.php?id=61572136837505&locale=es_LA" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-sky-50 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/20 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-[#0D0D0D] rounded-xl flex items-center justify-center text-sky-600 dark:text-sky-400 group-hover:scale-110 transition-transform">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Facebook</h3>
                <p className="text-sm text-sky-700 dark:text-sky-300">Promociones y novedades</p>
              </div>
            </a>

            <a href="https://www.instagram.com/caremountain?igsh=YWNkdGFhY3p0anB5" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-[#0D0D0D] rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Instagram</h3>
                <p className="text-sm text-rose-700 dark:text-rose-300">Testimonios y estilo de vida</p>
              </div>
            </a>
            
            <a href="https://www.tiktok.com/@mountaincare?_r=1&_t=ZS-95xgibG93rO" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 bg-white dark:bg-[#0D0D0D] rounded-xl flex items-center justify-center text-gray-900 dark:text-white group-hover:scale-110 transition-transform">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.16-3.44-3.37-3.46-5.7-.02-1.29.26-2.54.82-3.69.94-1.88 2.81-3.26 4.93-3.48 1.35-.14 2.73.08 3.9.72v4.11c-.55-.38-1.2-.6-1.87-.62-1.14-.04-2.27.56-2.82 1.54-.53.97-.47 2.19.14 3.09.6.93 1.71 1.53 2.81 1.5 1.17-.03 2.27-.64 2.84-1.64.44-.75.64-1.63.64-2.51V.02z"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">TikTok</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Contenido viral y tips</p>
              </div>
            </a>
          </div>
        </div>

        {}
        <div className="bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-3xl p-8 md:p-10 shadow-xl dark:shadow-2xl flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Cotizar por WhatsApp</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Selecciona lo que te interesa y envíanos tu mensaje directamente.</p>
          </div>
          
          <form onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-5 flex-1 justify-between">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Tu Nombre</label>
                <input required type="text" id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Ej. María Pérez" className="w-full bg-gray-50 dark:bg-[#0D0D0D] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="product" className="text-sm font-medium text-gray-700 dark:text-gray-300">¿Qué producto te interesa?</label>
                <select id="product" value={product} onChange={e => setProduct(e.target.value)} className="w-full bg-gray-50 dark:bg-[#0D0D0D] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors appearance-none cursor-pointer">
                  <option value="Consulta General">Consulta General</option>
                  <option value="Combo Mountain Care">Combo Mountain Care (Kit Completo)</option>
                  <option value="Crema Qawinca">Crema Qawinca Básica</option>
                  <option value="Qawinca Mascarilla Purificadora">Mascarilla Purificadora</option>
                  <option value="Qawinca Jabón Artesanal">Jabón Artesanal</option>
                  <option value="Qawinca Balsamo Labial">Bálsamo Labial</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Tu mensaje</label>
                <textarea required id="message" value={message} onChange={e => setMessage(e.target.value)} rows={4} placeholder="Hola, quisiera saber si hacen envíos a..." className="w-full bg-gray-50 dark:bg-[#0D0D0D] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors resize-none"></textarea>
              </div>
            </div>

            <button type="submit" disabled={!name.trim() || !message.trim()} className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              ENVIAR POR WHATSAPP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
