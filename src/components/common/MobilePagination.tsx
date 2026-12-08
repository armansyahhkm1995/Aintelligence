import React, { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

interface MobilePaginationProps {
  totalItems: number
  /** Kata benda di kalimat info, mis. "data", "tugas", "kelompok topik" */
  noun?: string
  /** Terkendali bila currentPage/pageSize diberikan; selain itu memakai state internal */
  currentPage?: number
  pageSize?: number
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
  pageSizeOptions?: number[]
}

const pageNumbers = (current: number, total: number): (number | '...')[] => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, '...', total]
  if (current >= total - 2) return [1, '...', total - 2, total - 1, total]
  return [1, '...', current, '...', total]
}

/**
 * Paginasi khusus ponsel (disembunyikan di sm ke atas; desktop memakai paginasi lama).
 * Baris 1: "Menampilkan a-b dari n data". Baris 2: dropdown jumlah baris di kiri,
 * grup chevron (‹ nomor halaman ›) di kanan.
 */
export const MobilePagination: React.FC<MobilePaginationProps> = ({
  totalItems,
  noun = 'data',
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 25],
}) => {
  const [innerPage, setInnerPage] = useState(1)
  const [innerSize, setInnerSize] = useState(pageSizeOptions[0])

  const size = pageSize ?? innerSize
  const totalPages = Math.max(1, Math.ceil(totalItems / size))
  const page = Math.min(currentPage ?? innerPage, totalPages)

  const goTo = (p: number) => {
    const next = Math.min(Math.max(1, p), totalPages)
    if (onPageChange) onPageChange(next)
    else setInnerPage(next)
  }
  const changeSize = (s: number) => {
    if (onPageSizeChange) onPageSizeChange(s)
    else {
      setInnerSize(s)
      setInnerPage(1)
    }
  }

  const start = totalItems === 0 ? 0 : (page - 1) * size + 1
  const end = Math.min(page * size, totalItems)

  const navBtn =
    'w-9 h-9 shrink-0 flex items-center justify-center border border-slate-200 rounded-lg text-slate-700 active:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer'

  return (
    <div className="sm:hidden pt-2 space-y-2.5 text-xs text-slate-600">
      <p>
        Menampilkan {start}-{end} dari {totalItems} {noun}
      </p>
      <div className="flex items-center justify-between gap-2">
        <div className="relative shrink-0">
          <select
            aria-label="Jumlah baris per halaman"
            value={size}
            onChange={(e) => changeSize(Number(e.target.value))}
            className="appearance-none h-9 bg-slate-50 border border-slate-200 text-slate-800 font-medium rounded-lg pl-3 pr-8 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {pageSizeOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            onClick={() => goTo(page - 1)}
            disabled={page === 1}
            className={navBtn}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {pageNumbers(page, totalPages).map((p, i) =>
            p === '...' ? (
              <span key={`e${i}`} className="px-0.5 text-slate-400">
                ...
              </span>
            ) : (
              <button
                key={p}
                type="button"
                onClick={() => goTo(p)}
                className={`w-8 h-9 shrink-0 rounded-lg font-bold flex items-center justify-center cursor-pointer ${
                  page === p ? 'bg-[#1866EF] text-white shadow-2xs' : 'text-slate-700 active:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ),
          )}
          <button
            type="button"
            aria-label="Halaman berikutnya"
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages}
            className={navBtn}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
