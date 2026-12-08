import React from 'react'
import { Lock, Eye, Edit, RefreshCw, Clock } from 'lucide-react'

export type ProcessStatus = 'selesai' | 'diproses' | 'antre' | 'gagal'

interface MobileRecordCardProps {
  title: string
  processStatus: ProcessStatus
  /** Status ketersediaan mentah: 'Tersedia' | 'Diambil oleh X' | 'Disetujui ...' */
  status: string
  editor: string
  /** Dikunci editor lain (bukan pengguna saat ini) */
  isLockedByOther: boolean
  /** Arahan sudah disetujui (read-only, hanya lihat) */
  isApproved?: boolean
  /** Baris info tambahan (label : nilai) */
  details: { label: string; value: React.ReactNode }[]
  /** Hanya admin yang melihat tombol muat ulang saat proses gagal */
  canRetry?: boolean
  onRetry?: (e: React.MouseEvent) => void
  onOpen: () => void
  /** Kata benda untuk label tombol, mis. "Arahan" atau "Draf" */
  noun: string
}

const processBadge = (s: ProcessStatus) => {
  const map: Record<ProcessStatus, { label: string; cls: string }> = {
    selesai: { label: 'Selesai', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    diproses: { label: 'Diproses', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    antre: { label: 'Antre', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    gagal: { label: 'Gagal', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
  }
  return map[s]
}

/**
 * Kartu daftar untuk layar ponsel. Menggantikan baris tabel di bawah breakpoint md
 * agar tidak perlu scroll horizontal dan target sentuh cukup besar.
 */
export const MobileRecordCard: React.FC<MobileRecordCardProps> = ({
  title,
  processStatus,
  status,
  editor,
  isLockedByOther,
  isApproved = false,
  details,
  canRetry = false,
  onRetry,
  onOpen,
  noun,
}) => {
  const proc = processBadge(processStatus)
  const isReady = processStatus === 'selesai'

  let availability: React.ReactNode
  if (!isReady) {
    availability = (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-rose-50 text-rose-700 border-rose-200">
        Belum Tersedia
      </span>
    )
  } else if (status === 'Tersedia') {
    availability = (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-[#ECFDF5] text-[#15803D] border-[#A7F3D0]">
        Tersedia
      </span>
    )
  } else if (status.startsWith('Diambil')) {
    availability = (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-amber-50 text-amber-700 border-amber-200 max-w-full">
        <Lock className="w-3 h-3 shrink-0" />
        <span className="truncate">{status}</span>
      </span>
    )
  } else {
    availability = <span className="text-xs font-medium text-slate-700">{status}</span>
  }

  let action: React.ReactNode
  if (!isReady) {
    action = (
      <button
        type="button"
        disabled
        className="w-full min-h-11 rounded-lg border border-slate-200 bg-slate-50 text-slate-400 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-not-allowed"
      >
        <Clock className="w-4 h-4" />
        <span>Menunggu proses AI</span>
      </button>
    )
  } else if (isApproved) {
    action = (
      <button
        type="button"
        onClick={onOpen}
        className="w-full min-h-11 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 active:bg-blue-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Eye className="w-4 h-4" />
        <span>Lihat {noun}</span>
      </button>
    )
  } else if (isLockedByOther) {
    action = (
      <button
        type="button"
        onClick={onOpen}
        className="w-full min-h-11 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 active:bg-amber-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Lock className="w-4 h-4" />
        <span className="truncate">Dikerjakan {editor} · Lihat</span>
      </button>
    )
  } else {
    action = (
      <button
        type="button"
        onClick={onOpen}
        className="w-full min-h-11 rounded-lg bg-[#1866EF] active:bg-blue-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Edit className="w-4 h-4" />
        <span>Buka {noun}</span>
      </button>
    )
  }

  return (
    <li
      className={`rounded-xl border p-3.5 space-y-3 ${
        !isReady
          ? 'bg-slate-50/60 border-slate-200'
          : isLockedByOther
          ? 'bg-amber-50/30 border-amber-200'
          : 'bg-white border-[#DBEAFE]'
      }`}
    >
      <div className="flex items-start gap-2">
        {isLockedByOther && <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-1" />}
        <h3 className="text-sm font-semibold text-slate-900 leading-snug">{title}</h3>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${proc.cls}`}
        >
          Proses AI: {proc.label}
        </span>
        {availability}
      </div>

      {processStatus === 'gagal' && canRetry && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="w-full min-h-11 rounded-lg border border-slate-200 text-slate-700 active:bg-blue-50 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Muat Ulang Proses</span>
        </button>
      )}

      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
        {details.map((d) => (
          <React.Fragment key={d.label}>
            <dt className="text-slate-500">{d.label}</dt>
            <dd className="text-slate-800 font-medium min-w-0 break-words">{d.value}</dd>
          </React.Fragment>
        ))}
        <dt className="text-slate-500">Editor</dt>
        <dd className="text-slate-800 font-medium">
          {isReady && editor !== '-' ? editor : <span className="text-slate-400">-</span>}
        </dd>
      </dl>

      {action}
    </li>
  )
}
