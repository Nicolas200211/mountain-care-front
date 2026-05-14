"use client";

import Image from 'next/image';
import { useState } from 'react';
import { mockFeaturedProducts, Product } from '../../mocks/Products.mock';
import { Pagination } from '../../../shared/components/Pagination/Pagination';
import { ProductModal } from '../../../shared/components/Modal/ProductModal';

export const FeaturedProducts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const ITEMS_PER_PAGE = 8;
  const totalPages = Math.ceil(mockFeaturedProducts.length / ITEMS_PER_PAGE);
  const currentProducts = mockFeaturedProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const section = document.getElementById('productos');
    if (section) {
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const emptySlots = ITEMS_PER_PAGE - currentProducts.length;

  return (
    <section id="productos" className="w-full flex flex-col gap-8 scroll-mt-24 min-h-screen lg:min-h-0 relative">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          Catálogo Facial
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl">
          Nuestras cremas y jabones artesanales con ingredientes orgánicos.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {currentProducts.map((product) => (
          <div 
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="cursor-pointer bg-white dark:bg-[#161616] border border-gray-200 dark:border-white/5 rounded-2xl p-6 shadow-lg dark:shadow-xl hover:border-amber-300 dark:hover:border-amber-500/30 transition-all duration-300 flex flex-col h-full group"
          >
            <div className="w-full aspect-square bg-gray-50 dark:bg-[#0D0D0D] border border-gray-100 dark:border-white/5 rounded-xl mb-6 relative overflow-hidden group-hover:shadow-inner transition-all">
              <Image 
                src={product.imageUrl} 
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {product.status === 'LOW_STOCK' && (
                <div className="absolute top-3 right-3">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                </div>
              )}
              {product.status === 'SOLD_OUT' && (
                <div className="absolute top-3 right-3">
                  <span className="flex h-3 w-3 relative">
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col flex-1 gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                  {product.id}
                </span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400 text-lg">
                  S/ {product.price.toFixed(2)}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
                {product.name}
              </h3>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 rounded-md border border-gray-200 dark:border-white/5">
                    {tag}
                  </span>
                ))}
              </div>

              <button 
                disabled={product.status === 'SOLD_OUT'}
                className={`w-full font-mono text-sm font-medium py-3 rounded-xl transition-all duration-300 border ${
                  product.status === 'SOLD_OUT' 
                    ? 'bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-600 border-transparent cursor-not-allowed'
                    : 'bg-white dark:bg-transparent text-gray-900 dark:text-white border-gray-200 dark:border-white/10 hover:bg-amber-500 hover:text-white hover:border-amber-500 dark:hover:bg-amber-500/20 dark:hover:text-amber-400 dark:hover:border-amber-500/30'
                }`}
              >
                {product.status === 'SOLD_OUT' ? 'AGOTADO' : 'VER DETALLES'}
              </button>
            </div>
          </div>
        ))}
        {emptySlots > 0 && Array.from({ length: emptySlots }).map((_, i) => (
          <div key={`empty-${i}`} className="hidden sm:block invisible pointer-events-none" />
        ))}
      </div>

      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={handlePageChange} 
      />

      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
