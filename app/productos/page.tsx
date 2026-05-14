import { FeaturedProducts } from "../../modules/home/components/FeaturedProducts/FeaturedProducts";

export default function ProductosPage() {
  return (
    <div className="w-full py-8 fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Nuestro Catálogo</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg">
          Descubre nuestra línea completa de jabones artesanales y cremas naturales. Cada producto de Mountain Care está elaborado cuidadosamente con qawinca para hidratar y proteger tu piel de forma natural.
        </p>
      </div>
      <FeaturedProducts />
    </div>
  );
}
