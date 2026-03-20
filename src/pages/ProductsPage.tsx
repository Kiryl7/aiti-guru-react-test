import { Button, Center, Stack, Text } from '@mantine/core';
import { useDisclosure, useDebouncedValue } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useQuery } from '@tanstack/react-query';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AddProductModal } from '@/components/AddProductModal';
import { ProductsTable } from '@/components/ProductsTable';
import { ProductsToolbar } from '@/components/ProductsToolbar';
import { fetchProducts } from '@/api/products';
import { useAuthStore } from '@/stores/auth.store';
import type { AddProductPayload, ProductRow, SortField, SortOrder } from '@/types/product';
import { PRODUCTS_PAGE_SIZE } from '@/utils/constants';
import './products-page.css';

const defaultSort: SortField = 'price';
const defaultOrder: SortOrder = 'asc';

function sortRows(rows: ProductRow[], sortBy: SortField, sortOrder: SortOrder) {
  return [...rows].sort((left, right) => {
    const leftValue = left[sortBy];
    const rightValue = right[sortBy];

    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return sortOrder === 'asc' ? leftValue - rightValue : rightValue - leftValue;
    }

    const leftText = String(leftValue).toLocaleLowerCase('ru');
    const rightText = String(rightValue).toLocaleLowerCase('ru');
    return sortOrder === 'asc'
      ? leftText.localeCompare(rightText, 'ru')
      : rightText.localeCompare(leftText, 'ru');
  });
}

function getPaginationItems(page: number, totalPages: number) {
  const maxVisible = Math.min(5, totalPages);
  let start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function ProductsPage() {
  const logout = useAuthStore((state) => state.logout);
  const [searchParams, setSearchParams] = useSearchParams();
  const [opened, { open, close }] = useDisclosure(false);
  const [search, setSearch] = useState(searchParams.get('q') ?? '');
  const [debouncedSearch] = useDebouncedValue(search, 350);
  const [localProducts, setLocalProducts] = useState<ProductRow[]>([]);

  const sortBy = (searchParams.get('sortBy') as SortField) ?? defaultSort;
  const sortOrder = (searchParams.get('order') as SortOrder) ?? defaultOrder;
  const activePage = Number(searchParams.get('page') ?? '1');

  const { data = [], isLoading, isFetching, isError } = useQuery({
    queryKey: ['products', debouncedSearch],
    queryFn: () => fetchProducts(debouncedSearch),
  });

  const mergedRows = useMemo(() => {
    const normalizedQuery = debouncedSearch.trim().toLocaleLowerCase('ru');
    const filteredLocals = localProducts.filter((product) => {
      if (!normalizedQuery) return true;
      return [product.title, product.brand, product.sku, product.category].some((item) =>
        item.toLocaleLowerCase('ru').includes(normalizedQuery),
      );
    });

    return sortRows([...filteredLocals, ...data], sortBy, sortOrder);
  }, [data, localProducts, debouncedSearch, sortBy, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(mergedRows.length / PRODUCTS_PAGE_SIZE));
  const page = Math.min(activePage, totalPages);
  const visibleRows = mergedRows.slice((page - 1) * PRODUCTS_PAGE_SIZE, page * PRODUCTS_PAGE_SIZE);
  const paginationItems = getPaginationItems(page, totalPages);
  const from = visibleRows.length ? (page - 1) * PRODUCTS_PAGE_SIZE + 1 : 0;
  const to = (page - 1) * PRODUCTS_PAGE_SIZE + visibleRows.length;

  const updateParams = (next: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    setSearchParams(params, { replace: true });
  };

  const handleSort = (field: SortField) => {
    const nextOrder: SortOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    updateParams({ sortBy: field, order: nextOrder, page: '1' });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    updateParams({ q: value || null, page: '1' });
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) {
      return;
    }

    updateParams({ page: String(nextPage) });
  };

  const handleAddProduct = (values: AddProductPayload) => {
    const newProduct: ProductRow = {
      id: Date.now(),
      title: values.title,
      brand: values.brand,
      sku: values.sku,
      category: 'Локальный товар',
      price: values.price,
      rating: 5,
      stock: 1,
      thumbnail: '',
      isLocal: true,
    };

    setLocalProducts((current) => [newProduct, ...current]);
    notifications.show({
      title: 'Товар добавлен',
      message: `${values.title} появился в таблице`,
      color: 'teal',
    });
  };

  const handleReset = () => {
    setSearch('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="products-layout">
      <div className="products-body">
        <ProductsToolbar search={search} onSearchChange={handleSearchChange} onLogout={logout} />

        {isError ? (
          <Center className="products-error">
            <Stack gap="xs" align="center">
              <Text fw={700}>Не удалось загрузить товары</Text>
              <Button variant="light" onClick={() => window.location.reload()}>
                Перезагрузить страницу
              </Button>
            </Stack>
          </Center>
        ) : (
          <>
            <ProductsTable
              rows={visibleRows}
              loading={isLoading || isFetching}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={handleSort}
              onAddClick={open}
              onReset={handleReset}
            />

            <div className="products-footer">
              <p className="products-footer__summary">
                Показано {from}-{to} из {mergedRows.length}
              </p>

              <nav className="products-pagination" aria-label="Pagination">
                <button
                  type="button"
                  className="products-pagination__arrow"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  aria-label="Предыдущая страница"
                >
                  <IconChevronLeft size={18} stroke={1.8} />
                </button>

                <div className="products-pagination__numbers">
                  {paginationItems.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`products-pagination__number ${item === page ? 'is-active' : ''}`}
                      onClick={() => handlePageChange(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="products-pagination__arrow"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Следующая страница"
                >
                  <IconChevronRight size={18} stroke={1.8} />
                </button>
              </nav>
            </div>
          </>
        )}
      </div>

      <AddProductModal opened={opened} onClose={close} onSubmit={handleAddProduct} />
    </div>
  );
}
