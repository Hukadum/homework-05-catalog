import { Link } from 'react-router-dom';

interface NavigationProps {
  favoritesCount: number;
  onResetSearch: () => void;
}

export function Navigation({ favoritesCount, onResetSearch }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          to="/"
          onClick={onResetSearch}
          className="text-lg font-bold text-slate-900"
        >
          Каталог товаров
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link
            to="/"
            onClick={onResetSearch}
            className="text-slate-700 hover:text-blue-600"
          >
            Каталог
          </Link>
          <Link to="/favorites" className="text-slate-700 hover:text-blue-600">
            Избранное ({favoritesCount})
          </Link>
        </div>
      </nav>
    </header>
  );
}
