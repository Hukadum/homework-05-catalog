import type { Product } from '../types';
import { ProductList } from '../components/ProductList';

interface FavoritesPageProps {
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

export function FavoritesPage({
  favorites,
  onToggleFavorite,
}: FavoritesPageProps) {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Избранное</h1>
      {favorites.length === 0 ? (
        <p className="py-8 text-center text-base text-slate-600">
          В избранном пока ничего нет
        </p>
      ) : (
        <ProductList
          products={favorites}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  );
}
