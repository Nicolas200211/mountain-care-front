"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio' },
  { href: '/productos', label: 'Productos' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/escaner', label: 'Escáner IA', isSpecial: true },
  { href: '/contacto', label: 'Contacto' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();

  // Bloqueo de scroll cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 w-full z-[999] transition-all duration-300">
      {/* Glassmorphism Background Container */}
      <div className="absolute inset-0 bg-white/80 dark:bg-[#0D0D0D]/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/5" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group z-[1001]">
          <Image
            src="/img/logo/logo.png"
            alt="Mountain Care"
            width={130}
            height={45}
            className="object-contain transition-all duration-500 group-hover:scale-105 dark:brightness-0 dark:invert"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              
              if (item.isSpecial) {
                return (
                  <li key={item.href}>
                    <Link 
                      href={item.href} 
                      className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                        isActive 
                          ? 'text-emerald-500 font-bold' 
                          : 'text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300'
                      }`}
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    className={`text-sm font-medium transition-colors ${
                      isActive 
                        ? 'text-amber-600 dark:text-amber-400 border-b-2 border-amber-600 dark:border-amber-400 pb-1' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions (Cart, Theme, Mobile Toggle) */}
        <div className="flex items-center gap-3 z-[1001]">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 active:scale-90"
            aria-label="Ver carrito"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-amber-500 text-white text-[10px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-white dark:border-[#0D0D0D] animate-in zoom-in shadow-sm">
                {totalItems}
              </span>
            )}
          </button>
          
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          <button 
            className="md:hidden p-2.5 text-gray-600 dark:text-gray-400 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 active:scale-90 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] md:hidden transition-opacity duration-500 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white dark:bg-[#0D0D0D] z-[1001] md:hidden transition-transform duration-500 ease-out shadow-2xl flex flex-col ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8 flex flex-col h-full">
          {/* Header in Menu */}
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-xs font-black tracking-[0.2em] text-gray-400 dark:text-gray-600 uppercase">Navegación</h2>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-4 flex-1">
            {NAV_ITEMS.map((item, index) => {
              const isActive = pathname === item.href;
              
              return (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 ${
                    isActive 
                      ? 'bg-amber-500/5 border-amber-500/20 text-amber-600 dark:text-amber-400' 
                      : 'bg-gray-50 dark:bg-white/5 border-transparent text-gray-700 dark:text-gray-300 hover:border-gray-200 dark:hover:border-white/10'
                  }`}
                  style={{ 
                    transitionDelay: `${index * 50}ms`,
                    animation: isMenuOpen ? `slide-in 0.5s ease forwards ${index * 0.1}s` : 'none',
                    opacity: 0,
                    transform: 'translateX(20px)'
                  }}
                >
                  <div className="flex items-center gap-4">
                    {item.isSpecial && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}
                    <span className="text-lg font-bold tracking-tight">{item.label}</span>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </Link>
              );
            })}
          </nav>

          {/* Footer in Menu */}
          <div className="mt-auto pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">Tema del sitio</span>
              <ThemeToggle />
            </div>
            <p className="text-[10px] text-gray-400 dark:text-gray-600 font-mono text-center tracking-widest uppercase">
              Mountain Care &copy; 2026
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  );
};
