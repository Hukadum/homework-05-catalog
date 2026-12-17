import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="py-12 text-center">
      <h1 className="mb-3 text-2xl font-bold text-slate-900">
        Маршрут не найден
      </h1>
      <p className="mb-6 text-sm text-slate-600">
        Запрашиваемая страница не существует.
      </p>
      <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
        Перейти в каталог
      </Link>
    </section>
  );
}
