import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import { RequestState } from '../components/RequestState';

interface ProductPageProps {
  products: Product[];
  loading: boolean;
  error: boolean;
}

export function ProductPage({ products, loading, error }: ProductPageProps) {
  const { id } = useParams();

  if (loading || error) {
    return <RequestState loading={loading} error={error} />;
  }

  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return (
      <section className="py-8 text-center">
        <p className="mb-4 text-lg font-semibold text-slate-800">
          Товар не найден
        </p>
        <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <span className="inline-block rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
        {product.category}
      </span>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 break-words">
        {product.title}
      </h1>
      <p className="mt-4 text-xl font-bold text-slate-800">{product.price}</p>
      <div className="mt-6">
        <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Назад в каталог
        </Link>
      </div>
    </section>
  );
}
