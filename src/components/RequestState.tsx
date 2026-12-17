interface RequestStateProps {
  loading: boolean;
  error: boolean;
}

export function RequestState({ loading, error }: RequestStateProps) {
  if (loading) {
    return (
      <p className="py-8 text-center text-base text-slate-600">
        Загрузка товаров...
      </p>
    );
  }

  if (error) {
    return (
      <p className="py-8 text-center text-base font-medium text-red-600">
        Не удалось загрузить товары
      </p>
    );
  }

  return null;
}
