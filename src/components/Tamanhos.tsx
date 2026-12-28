import type { Produto, Tamanho } from '../data/types'
import { estoqueDe } from '../lib/util'

interface Props {
  produto: Produto
  valor: Tamanho | null
  aoMudar: (t: Tamanho) => void
  compacto?: boolean
}

export function Tamanhos({ produto, valor, aoMudar, compacto }: Props) {
  return (
    <div role="group" aria-label={`Tamanho de ${produto.nome}`} className="flex flex-wrap gap-1.5">
      {(Object.keys(produto.estoque) as Tamanho[]).map((t) => {
        const tem = estoqueDe(produto, t) > 0
        return (
          <button
            key={t}
            type="button"
            disabled={!tem}
            aria-pressed={valor === t}
            aria-label={tem ? `Tamanho ${t}` : `Tamanho ${t}, esgotado`}
            onClick={() => aoMudar(t)}
            className={`grid place-items-center border text-sm font-semibold transition-colors ${
              compacto ? 'h-11 min-w-10 px-1.5' : 'h-12 min-w-14 px-3'
            } ${
              valor === t
                ? 'border-preto bg-preto text-cru'
                : tem
                  ? 'border-preto/25 hover:border-preto'
                  : 'border-preto/10 text-cinza line-through'
            }`}
          >
            {t}
          </button>
        )
      })}
    </div>
  )
}
