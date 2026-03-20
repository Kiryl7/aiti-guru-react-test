import { IconCirclePlus, IconDots, IconRefresh } from '@tabler/icons-react';
import type { ProductRow, SortField, SortOrder } from '@/types/product';
import { formatPrice, formatRating } from '@/utils/format';

interface ProductsTableProps {
  rows: ProductRow[];
  loading: boolean;
  sortBy: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  onAddClick: () => void;
  onReset: () => void;
}

const columns: Array<{ key: SortField; label: string; className?: string }> = [
  { key: 'title', label: 'Наименование', className: 'is-product' },
  { key: 'brand', label: 'Вендор' },
  { key: 'sku', label: 'Артикул' },
  { key: 'rating', label: 'Оценка' },
  { key: 'price', label: 'Цена, ₽' },
];

export function ProductsTable({
  rows,
  loading,
  sortBy,
  sortOrder,
  onSort,
  onAddClick,
  onReset,
}: ProductsTableProps) {
  return (
    <section className="products-card">
      <header className="products-card__header">
        <div>
          <h2 className="products-card__title">Все позиции</h2>
        </div>

        <div className="products-card__actions">
          <button
            type="button"
            className="products-icon-button"
            onClick={onReset}
            aria-label="Сбросить поиск и фильтры"
          >
            <IconRefresh size={22} stroke={1.8} />
          </button>

          <button type="button" className="products-primary-button" onClick={onAddClick}>
            <IconCirclePlus size={22} stroke={1.8} />
            <span>Добавить товар</span>
          </button>
        </div>
      </header>

      <div className="products-table">
        <div className="products-table__head">
          {columns.map((column) => {
            const active = sortBy === column.key;
            return (
              <button
                key={column.key}
                type="button"
                className={`products-table__head-cell ${column.className ?? ''} ${active ? 'is-active' : ''}`}
                onClick={() => onSort(column.key)}
              >
                <span>{column.label}</span>
                {active ? <small>{sortOrder === 'asc' ? '↑' : '↓'}</small> : null}
              </button>
            );
          })}
          <div className="products-table__head-cell is-actions" aria-hidden="true" />
        </div>

        <div className="products-table__body">
          {rows.map((row) => (
            <article
              key={`${row.isLocal ? 'local' : 'remote'}-${row.id}`}
              className={`products-row ${row.isLocal ? 'is-local' : ''}`}
            >
              {row.isLocal ? <div className="products-row__accent" aria-hidden="true" /> : null}

              <div className="products-row__main">
                <div className={`products-row__checkbox ${row.isLocal ? 'is-checked' : ''}`} aria-hidden="true" />

                <div className="products-row__thumb">
                  {row.thumbnail ? <img src={row.thumbnail} alt={row.title} /> : null}
                </div>

                <div className="products-row__name">
                  <strong title={row.title}>{row.title}</strong>
                  <span>{row.category}</span>
                </div>
              </div>

              <div className="products-row__details">
                <span className="products-row__brand">{row.brand}</span>
                <span>{row.sku}</span>
                <span className={row.rating < 4 ? 'is-danger' : ''}>{formatRating(row.rating)}</span>
                <span className="products-row__price">{formatPrice(row.price)}</span>
              </div>

              <div className="products-row__actions">
                <button type="button" className="products-row__plus" aria-label={`Добавить ${row.title}`}>
                  <IconCirclePlus size={24} stroke={1.9} />
                </button>
                <button type="button" className="products-row__more" aria-label={`Действия для ${row.title}`}>
                  <IconDots size={22} stroke={1.9} />
                </button>
              </div>
            </article>
          ))}

          {!rows.length && !loading ? (
            <div className="products-empty">По вашему запросу товары не найдены.</div>
          ) : null}
          {loading ? <div className="products-loading">Загрузка товаров...</div> : null}
        </div>
      </div>
    </section>
  );
}
