import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
          {product.category}
        </span>
        <h2 className="mt-2 text-base font-semibold text-slate-900 break-words">
          <Link to={`/products/${product.id}`} className="hover:text-blue-600">
            {product.title}
          </Link>
        </h2>
        <p className="mt-2 text-lg font-bold text-slate-800">{product.price}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <Link
          to={`/products/${product.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Подробнее
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product)}
          className={
            isFavorite
              ? 'rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-200'
              : 'rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200'
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  );
}
