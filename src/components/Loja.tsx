import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categorias, type Categoria, type Produto } from '../data/types'
import { useCatalogo } from '../context/Catalogo'
import { ProdutoCard } from './ProdutoCard'

type Filtro = 'todas' | Categoria | 'exclusivas' | 'novidades'
const filtros: [Filtro, string][] = [
  ['todas', 'Todas'],
  ...(Object.entries(categorias) as [Categoria, string][]),
  ['exclusivas', 'Peças exclusivas'],
  ['novidades', 'Novidades'],
]
const passa = (p: Produto, f: Filtro) =>
  f === 'todas' || (f === 'exclusivas' ? !!p.exclusiva : f === 'novidades' ? !!p.novidade : p.categoria === f)

export function Loja({ limite }: { limite?: number }) {
  const produtos = useCatalogo()
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [ordem, setOrdem] = useState('destaque')

  const lista = useMemo(() => {
    const l = produtos.filter((p) => passa(p, filtro))
    if (ordem === 'menor') l.sort((a, b) => a.preco - b.preco)
    if (ordem === 'maior') l.sort((a, b) => b.preco - a.preco)
    return l
  }, [produtos, filtro, ordem])
  const visiveis = limite ? lista.slice(0, limite) : lista

  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-preto/15 pb-3">
        <div role="group" aria-label="Filtrar por categoria" className="-mx-[18px] flex max-w-[calc(100%+36px)] gap-x-6 overflow-x-auto px-[18px] [scrollbar-width:none] sm:mx-0 sm:max-w-full sm:flex-wrap sm:px-0">
          {filtros.map(([id, nome]) => (
            <button
              key={id}
              aria-pressed={filtro === id}
              onClick={() => setFiltro(id)}
              className={`min-h-11 shrink-0 whitespace-nowrap text-[15px] font-medium underline-offset-8 decoration-2 ${
                filtro === id ? 'underline' : 'text-grafite hover:text-preto'
              }`}
            >
              {nome}
            </button>
          ))}
        </div>
        {!limite && (
          <label className="flex items-center gap-2 text-[15px]">
            <span className="text-grafite">Ordenar</span>
            <select value={ordem} onChange={(e) => setOrdem(e.target.value)} className="min-h-11 bg-transparent font-medium">
              <option value="destaque">Destaques</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </label>
        )}
      </div>
      <p role="status" className="sr-only">{lista.length} peças encontradas</p>
      {visiveis.length ? (
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((p) => <ProdutoCard key={p.id} produto={p} />)}
        </div>
      ) : (
        <p className="py-16 text-lg">Nenhuma peça nesta categoria por enquanto.</p>
      )}
      {limite && (
        <div className="mt-12 text-center">
          <Link to="/colecao" className="botao border border-preto hover:bg-preto hover:text-cru">Ver a coleção completa</Link>
        </div>
      )}
    </>
  )
}
