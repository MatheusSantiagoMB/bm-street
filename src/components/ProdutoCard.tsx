import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categorias, type Produto, type Tamanho } from '../data/types'
import { site } from '../config/site'
import { useSacola } from '../context/Sacola'
import { disponibilidade, moeda, totalEstoque } from '../lib/util'
import { Foto } from './Foto'
import { Tamanhos } from './Tamanhos'

const sizes = '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw'

export function ProdutoCard({ produto: p }: { produto: Produto }) {
  const { adicionar } = useSacola()
  const [tamanho, setTamanho] = useState<Tamanho | null>(null)
  const [avisar, setAvisar] = useState(false)
  const tem = totalEstoque(p) > 0
  const [capa, segunda] = p.imagens
  const url = `/produto/${p.slug}`

  return (
    <article className="flex flex-col">
      <Link to={url} className="group relative block aspect-[3/4] overflow-hidden bg-cinza/20" tabIndex={-1} aria-hidden>
        <Foto nome={capa.nome} alt="" sizes={sizes} className="size-full transition-transform duration-700 group-hover:scale-[1.03]" />
        {segunda && (
          <Foto nome={segunda.nome} alt="" sizes={sizes} className="absolute inset-0 size-full opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100" />
        )}
        <span className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5 text-[13px] font-semibold">
          {p.novidade && <span className="bg-cru px-2.5 py-1 text-preto">Novidade</span>}
          {p.exclusiva && <span className="bg-terra px-2.5 py-1 text-cru">Peça exclusiva</span>}
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="subtitulo text-xl">
            <Link to={url} className="underline-offset-4 hover:underline">{p.nome}</Link>
          </h3>
          <p className="shrink-0 text-lg font-semibold tabular-nums">{moeda(p.preco)}</p>
        </div>
        <p className="mb-4 mt-1 text-[15px] text-grafite">
          {categorias[p.categoria]}, {disponibilidade(p).toLowerCase()}
          {site.demonstracao && ' (exemplo)'}
        </p>
        <div className="mt-auto">
          <Tamanhos produto={p} valor={tamanho} compacto aoMudar={(t) => { setTamanho(t); setAvisar(false) }} />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to={url} className="botao border border-preto/30 !px-3 hover:border-preto">Ver peça</Link>
            <button
              disabled={!tem}
              onClick={() => (tamanho ? adicionar(p, tamanho) : setAvisar(true))}
              className="botao bg-preto !px-3 text-cru hover:bg-oliva disabled:bg-cinza/25 disabled:text-grafite"
            >
              {tem ? 'Pôr na sacola' : disponibilidade(p)}
            </button>
          </div>
          <p role="status" className="min-h-6 pt-1.5 text-sm font-medium text-terra">{avisar && 'Escolha um tamanho primeiro.'}</p>
        </div>
      </div>
    </article>
  )
}
