import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { Produto, Tamanho } from '../data/types'
import { useSacola } from '../context/Sacola'
import { disponibilidade, estoqueDe, moeda, totalEstoque } from '../lib/util'
import { Foto } from './Foto'

const sizes = '(min-width: 1024px) 24vw, (min-width: 640px) 38vw, 68vw'

/** Card enxuto da página inicial: foto, nome, preço, tamanho e sacola. */
export function ProdutoCompacto({ produto: p }: { produto: Produto }) {
  const id = useId()
  const { adicionar } = useSacola()
  const [tamanho, setTamanho] = useState<Tamanho | ''>('')
  const [avisar, setAvisar] = useState(false)
  const [capa, segunda] = p.imagens
  const url = `/produto/${p.slug}`

  function por() {
    if (tamanho) return adicionar(p, tamanho)
    setAvisar(true)
    document.getElementById(id)?.focus()
  }

  return (
    <article>
      <Link to={url} className="group relative block aspect-[3/4] overflow-hidden bg-cinza/20" tabIndex={-1} aria-hidden>
        <Foto nome={capa.nome} alt="" sizes={sizes} className="size-full" />
        {segunda && (
          <Foto nome={segunda.nome} alt="" sizes={sizes} className="absolute inset-0 size-full opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100" />
        )}
      </Link>
      <h3 className="mt-3 truncate text-[15px] font-semibold sm:text-base">
        <Link to={url} className="underline-offset-4 hover:underline">{p.nome}</Link>
      </h3>
      <p className="text-[15px] tabular-nums">{moeda(p.preco)}</p>
      {totalEstoque(p) > 0 ? (
        <div className="mt-2.5 flex sm:max-w-60">
          <label htmlFor={id} className="sr-only">Tamanho de {p.nome}</label>
          <select
            id={id}
            value={tamanho}
            onChange={(e) => { setTamanho(e.target.value as Tamanho); setAvisar(false) }}
            className={`h-11 min-w-0 flex-1 border bg-transparent px-2 text-base sm:text-[15px] ${avisar ? 'border-terra text-terra' : 'border-preto/30'}`}
          >
            <option value="" disabled>{avisar ? 'Escolha' : 'Tamanho'}</option>
            {(Object.keys(p.estoque) as Tamanho[]).map((t) => {
              const tem = estoqueDe(p, t) > 0
              return <option key={t} value={t} disabled={!tem}>{tem ? t : `${t}, esgotado`}</option>
            })}
          </select>
          <button onClick={por} aria-label={`Adicionar ${p.nome} à sacola`} className="grid size-11 shrink-0 place-items-center bg-preto text-cru transition-colors hover:bg-oliva">
            <Plus size={20} />
          </button>
        </div>
      ) : (
        <p className="mt-2.5 flex h-11 items-center text-[15px] text-grafite">{disponibilidade(p)}</p>
      )}
      <p role="status" className="sr-only">{avisar && 'Escolha um tamanho primeiro.'}</p>
    </article>
  )
}
