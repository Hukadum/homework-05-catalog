import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

export function ProductList({
  products,
  favorites,
  onToggleFavorite,
}: ProductListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const isFavorite = favorites.some((item) => item.id === product.id);
        return (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
          />
        );
      })}
    </div>
  );
}
