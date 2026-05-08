import { useCallback, useMemo, useState } from 'react';

export function usePaginationParams<Filters>(initialFilters: Filters, limit = 10) {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [lastFilters, setLastFilters] = useState<Filters>(filters);
  const [pageParams, setPageParams] = useState({ skip: 0, limit });
  const [total, setTotal] = useState(-1);

  const reset = useCallback(() => {
    setPageParams((p) => ({ ...p, skip: 0 }));
  }, []);

  const updateFilters = useCallback(
    (newFilters: Filters) => {
      if (JSON.stringify(lastFilters) === JSON.stringify(newFilters)) return;

      setLastFilters({ ...filters });
      setFilters(newFilters);
      reset();
    },
    [lastFilters, filters, reset]
  );

  const hasNextPage = useMemo(
    () => pageParams.skip + pageParams.limit < total,
    [total, pageParams.skip, pageParams.limit]
  );

  const next = useCallback(() => {
    if (hasNextPage) {
      setPageParams((p) => ({ ...p, skip: p.skip + p.limit }));
    }
  }, [hasNextPage]);

  const params = useMemo(() => ({ ...pageParams, ...filters }), [pageParams, filters]);

  return {
    params,
    updateFilters,
    total,
    setTotal,
    next,
    hasNextPage,
    reset,
  };
}
