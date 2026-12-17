import type { Product } from '../types';
import { SearchForm } from '../components/SearchForm';
import { RequestState } from '../components/RequestState';
import { ProductList } from '../components/ProductList';

interface CatalogPageProps {
  products: Product[];
  loading: boolean;
  error: boolean;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
  resetKey: number;
}

export function CatalogPage({
  products,
  loading,
  error,
  favorites,
  onToggleFavorite,
  searchQuery,
  onSearch,
  resetKey,
}: CatalogPageProps) {
  const filteredProducts = searchQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Каталог</h1>
      <SearchForm key={resetKey} onSearch={onSearch} />

      <RequestState loading={loading} error={error} />

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="py-8 text-center text-base text-slate-600">
          Ничего не найдено
        </p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <ProductList
          products={filteredProducts}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  );
}
