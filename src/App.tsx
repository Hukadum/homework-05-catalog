import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import type { Product, ProductsResponse } from './types';
import { Navigation } from './components/Navigation';
import { CatalogPage } from './pages/CatalogPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProductPage } from './pages/ProductPage';
import { NotFoundPage } from './pages/NotFoundPage';

const API_URL = 'https://dummyjson.com/products?limit=30';

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('HTTP error');
        }
        const data: ProductsResponse = await response.json();
        setProducts(data.products);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setResetKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navigation
        favoritesCount={favorites.length}
        onResetSearch={handleResetSearch}
      />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                searchQuery={searchQuery}
                onSearch={setSearchQuery}
                resetKey={resetKey}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                loading={loading}
                error={error}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
