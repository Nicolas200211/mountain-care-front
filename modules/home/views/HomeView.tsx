import { Hero } from '../components/Hero/Hero';
import { FeaturedProducts } from '../components/FeaturedProducts/FeaturedProducts';
import { Benefits } from '../components/Benefits/Benefits';
import { Gallery } from '../components/Gallery/Gallery';

export const HomeView = () => {
  return (
    <div className="flex flex-col gap-16 w-full pb-16">
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <Gallery />
    </div>
  );
};
