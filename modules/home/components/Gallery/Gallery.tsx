"use client";

import Image from 'next/image';
import { useState } from 'react';
import { CommunityModal, CommunityPost } from '../../../shared/components/Modal/CommunityModal';
import { mockFeaturedProducts } from '../../mocks/Products.mock';

const galleryImages = [
  { src: '/img/modelo-crema.jpeg', alt: 'Modelo Crema 1', className: 'md:col-span-2 md:row-span-2', productId: 'PRD-CRE-UNI', personName: 'Valeria C.', quote: '"Mi piel nunca se ha sentido tan suave. Uso la Crema Universal todos los días y los resultados son increíbles."' },
  { src: '/img/modelo-jabon-de-piel-sensible.jpeg', alt: 'Modelo Jabón Piel Sensible', className: '', productId: 'PRD-CRE-SEN', personName: 'Sofía M.', quote: '"Por fin un producto botánico que no irrita mi piel sensible. Lo amo."' },
  { src: '/img/modelo-serum.jpeg', alt: 'Modelo Sérum', className: 'md:col-span-1 md:row-span-2', productId: 'PRD-SER-GRA', personName: 'Andrea R.', quote: '"El Sérum Matificante salvó mi zona T del brillo constante, es milagroso."' },
  { src: '/img/modelo-jabon-de-piel-grasa.jpeg', alt: 'Modelo Jabón Piel Grasa', className: '', productId: 'PRD-JAB-GRA', personName: 'Lucía F.', quote: '"Mis poros están visiblemente más limpios desde la primera semana de uso."' },
  { src: '/img/modelo2-crema.jpeg', alt: 'Modelo Crema 2', className: '', productId: 'PRD-TRT-NOC', personName: 'Camila G.', quote: '"Despierto con el rostro súper iluminado gracias a este tratamiento nocturno."' },
  { src: '/img/modelo-todas-las-cremas.jpeg', alt: 'Modelo Rutina Completa', className: 'md:col-span-2', productId: 'PRD-ACE-COR', personName: 'Micaela T.', quote: '"El aceite corporal es mi favorito absoluto, deja mi piel como seda brillante."' },
  { src: '/img/modelo-jabon-de-piel-seca.jpeg', alt: 'Modelo Jabón Piel Seca', className: '', productId: 'PRD-JAB-SEC', personName: 'Daniela P.', quote: '"Adiós a la sensación tirante después de ducharme, hidrata un montón la piel."' },
];

export const Gallery = () => {
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);

  const handleImageClick = (item: typeof galleryImages[0]) => {
    const product = mockFeaturedProducts.find(p => p.id === item.productId);
    if (product) {
      setSelectedPost({
        src: item.src,
        alt: item.alt,
        personName: item.personName,
        quote: item.quote,
        product: product,
      });
    }
  };

  return (
    <section className="w-full flex flex-col gap-8 py-12">
      <div className="flex flex-col items-center text-center gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-3 py-1 rounded-md border border-amber-200 dark:border-amber-500/20 inline-block mb-2">
          #MOUNTAINCARE
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Nuestra Comunidad
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Resultados reales para personas reales. Haz clic en las fotos para ver qué producto están usando.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] md:auto-rows-[200px] gap-4 mt-4">
        {galleryImages.map((img, index) => (
          <div 
            key={index} 
            onClick={() => handleImageClick(img)}
            className={`cursor-pointer relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-white/5 ${img.className}`}
          >
            <Image 
              src={img.src} 
              alt={img.alt} 
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span className="text-white font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Ver su rutina ✨</span>
            </div>
          </div>
        ))}
      </div>

      <CommunityModal 
        post={selectedPost}
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </section>
  );
};
