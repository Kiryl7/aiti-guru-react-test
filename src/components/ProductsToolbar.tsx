import { IconLogout, IconSearch } from '@tabler/icons-react';

interface ProductsToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
}

export function ProductsToolbar({ search, onSearchChange, onLogout }: ProductsToolbarProps) {
  return (
    <section className="products-topbar">
      <div className="products-topbar__title-block">
        <h1 className="products-topbar__title">Товары</h1>
      </div>

      <div className="products-topbar__menu">
        <label className="products-search" aria-label="Поиск товаров">
          <IconSearch size={24} stroke={1.8} />
          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.currentTarget.value)}
            placeholder="Поиск товаров..."
          />
        </label>

        <button type="button" className="products-logout" onClick={onLogout}>
          <IconLogout size={18} stroke={1.8} />
          <span>Выйти</span>
        </button>
      </div>
    </section>
  );
}
