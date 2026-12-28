import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Produto } from '../data/types'
import { ProdutoCompacto } from './ProdutoCompacto'

/** Fileira de peças que desliza para o lado. A próxima peça aparece cortada, para convidar a arrastar. */
export function Carrossel({ produtos }: { produtos: Produto[] }) {
  const ref = useRef<HTMLUListElement>(null)
  const [pos, setPos] = useState({ inicio: true, fim: false, feito: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => {
      const max = el.scrollWidth - el.clientWidth
      setPos({ inicio: el.scrollLeft < 4, fim: el.scrollLeft > max - 4, feito: (el.scrollLeft + el.clientWidth) / el.scrollWidth })
    }
    medir()
    el.addEventListener('scroll', medir, { passive: true })
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', medir)
      ro.disconnect()
    }
  }, [produtos])

  const andar = (lado: 1 | -1) => ref.current?.scrollBy({ left: lado * ref.current.clientWidth * 0.7, behavior: 'smooth' })
  const seta = 'grid size-12 place-items-center border border-preto/30 transition-colors enabled:hover:bg-preto enabled:hover:text-cru disabled:opacity-30'

  return (
    <div role="group" aria-label="Peças da coleção">
      <ul
        ref={ref}
        tabIndex={0}
        aria-label="Peças, deslize para o lado"
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return
          e.preventDefault()
          andar(e.key === 'ArrowRight' ? 1 : -1)
        }}
        className="trilho relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] focus-visible:-outline-offset-2 sm:gap-4"
      >
        {produtos.map((p) => (
          <li key={p.id} className="w-[64vw] max-w-[380px] shrink-0 snap-start sm:w-[38vw] lg:w-[23.5vw]">
            <ProdutoCompacto produto={p} />
          </li>
        ))}
      </ul>
      <div className="miolo mt-7 flex items-center gap-6">
        <div className="h-0.5 flex-1 bg-preto/15" aria-hidden>
          <div className="h-full origin-left bg-preto" style={{ transform: `scaleX(${pos.feito})` }} />
        </div>
        <div className="hidden gap-2 sm:flex">
          <button disabled={pos.inicio} onClick={() => andar(-1)} className={seta} aria-label="Peças anteriores"><ArrowLeft size={20} strokeWidth={1.75} /></button>
          <button disabled={pos.fim} onClick={() => andar(1)} className={seta} aria-label="Próximas peças"><ArrowRight size={20} strokeWidth={1.75} /></button>
        </div>
      </div>
    </div>
  )
}
