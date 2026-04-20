import { useMemo, useState } from 'react'

export function usePagination(totalItems: number, initialPageSize = 10) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)

  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalItems / pageSize)), [totalItems, pageSize])

  return {
    page,
    pageSize,
    totalPages,
    setPage,
    setPageSize,
  }
}
