import { useEffect } from 'react'

/**
 * Di ponsel (<640px) semua <table> ditampilkan sebagai daftar kartu lewat CSS (.m-cards).
 * Hook ini hanya menyiapkan penanda yang dibutuhkan CSS: label tiap sel (dari header kolom),
 * sel judul, sel aksi, dan pembungkus tabel. Tidak mengubah tampilan desktop.
 */

const TITLE_PRIORITY = ['judul', 'nama', 'detail aktivitas', 'kata kunci']

const clean = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim()

function prepareTable(table: HTMLTableElement, main: Element) {
  const headRow = table.tHead?.rows[table.tHead.rows.length - 1]
  if (!headRow) return

  const labels: string[] = []
  Array.from(headRow.cells).forEach((th) => {
    for (let i = 0; i < (th.colSpan || 1); i++) labels.push(clean(th.textContent))
  })

  // Tentukan kolom judul kartu
  let titleCol = -1
  for (const term of TITLE_PRIORITY) {
    titleCol = labels.findIndex((l) => l.toLowerCase().includes(term))
    if (titleCol >= 0) break
  }
  if (titleCol < 0) titleCol = labels.findIndex((l) => l !== '')

  table.classList.add('m-cards')

  Array.from(table.tBodies).forEach((tbody) => {
    Array.from(tbody.rows).forEach((tr) => {
      const cells = Array.from(tr.cells)
      if (cells.length === 1 && cells[0].colSpan > 1) {
        cells[0].dataset.role = 'empty'
        return
      }
      let col = 0
      cells.forEach((td) => {
        const label = labels[col] ?? ''
        if (td.dataset.label !== label) td.dataset.label = label
        let role = ''
        if (col === titleCol) role = 'title'
        else if (/^aksi$/i.test(label)) role = 'actions'
        else if (label === '') role = 'plain'
        if ((td.dataset.role || '') !== role) {
          if (role) td.dataset.role = role
          else delete td.dataset.role
        }
        // Tombol hanya-ikon pada sel aksi: tandai agar CSS menampilkan judul tombol sebagai teks
        td.querySelectorAll('button').forEach((b) => {
          const iconOnly = clean(b.textContent) === ''
          if (iconOnly && !b.hasAttribute('data-icon-only')) b.setAttribute('data-icon-only', '')
        })
        col += td.colSpan || 1
      })
    })
  })

  // Pembungkus yang hanya berisi tabel: lepaskan border/scroll agar kartu berdiri sendiri
  let el = table.parentElement
  let guard = 0
  while (el && el !== main && el.children.length === 1 && guard < 3) {
    el.classList.add('m-cards-wrap')
    el = el.parentElement
    guard++
  }
}

export function useMobileTableCards(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const main = document.querySelector('main')
    if (!main) return

    let frame = 0
    const run = () => {
      frame = 0
      main.querySelectorAll('table').forEach((t) => prepareTable(t as HTMLTableElement, main))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }

    run()
    const obs = new MutationObserver(schedule)
    obs.observe(main, { childList: true, subtree: true })
    return () => {
      obs.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])
}
