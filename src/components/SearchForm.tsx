import { useState, type FormEvent } from 'react';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [inputValue, setInputValue] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputValue.trim();

    if (trimmed.length === 0) {
      setValidationError('Введите название товара');
      return;
    }

    if (trimmed.length === 1) {
      setValidationError('Введите минимум 2 символа');
      return;
    }

    setValidationError('');
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Поиск по названию..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Найти
        </button>
      </div>
      {validationError && (
        <p className="mt-2 text-sm text-red-600">{validationError}</p>
      )}
    </form>
  );
}
