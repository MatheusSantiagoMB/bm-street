import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Produto, Tamanho } from '../data/types'
import { estoqueDe } from '../lib/util'
import { useCatalogo } from './Catalogo'

interface Item {
  id: string
  tamanho: Tamanho
  qtd: number
}
export interface ItemDetalhado extends Item {
  produto: Produto
  maximo: number
}

interface Sacola {
  itens: ItemDetalhado[]
  quantidade: number
  subtotal: number
  aberta: boolean
  setAberta: (v: boolean) => void
  adicionar: (p: Produto, t: Tamanho) => void
  alterar: (id: string, t: Tamanho, qtd: number) => void
  esvaziar: () => void
}

const CHAVE = 'bm-street:sacola'
const Ctx = createContext<Sacola | null>(null)

function ler(): Item[] {
  try {
    const dados: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    if (!Array.isArray(dados)) return []
    return dados.filter(
      (i): i is Item => typeof i?.id === 'string' && typeof i?.tamanho === 'string' && Number.isInteger(i?.qtd) && i.qtd > 0,
    )
  } catch {
    return []
  }
}

export function SacolaProvider({ children }: { children: ReactNode }) {
  const catalogo = useCatalogo()
  const [salvos, setSalvos] = useState<Item[]>(ler)
  const [aberta, setAberta] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(salvos))
    } catch {
      /* navegação privada: a sacola vale só para esta visita */
    }
  }, [salvos])

  // Cruza com o catálogo: preço e estoque são sempre os atuais, nunca os salvos no navegador.
  const itens = useMemo(
    () =>
      salvos.flatMap((i): ItemDetalhado[] => {
        const produto = catalogo.find((p) => p.id === i.id)
        const maximo = produto ? estoqueDe(produto, i.tamanho) : 0
        return produto && maximo > 0 ? [{ ...i, qtd: Math.min(i.qtd, maximo), produto, maximo }] : []
      }),
    [salvos, catalogo],
  )

  const valor: Sacola = {
    itens,
    quantidade: itens.reduce((s, i) => s + i.qtd, 0),
    subtotal: itens.reduce((s, i) => s + i.qtd * i.produto.preco, 0),
    aberta,
    setAberta,
    adicionar(p, t) {
      const maximo = estoqueDe(p, t)
      if (maximo === 0) return
      setSalvos((atual) => {
        const existe = atual.some((i) => i.id === p.id && i.tamanho === t)
        return existe
          ? atual.map((i) => (i.id === p.id && i.tamanho === t ? { ...i, qtd: Math.min(i.qtd + 1, maximo) } : i))
          : [...atual, { id: p.id, tamanho: t, qtd: 1 }]
      })
      setAberta(true)
    },
    alterar(id, t, qtd) {
      setSalvos((atual) =>
        qtd < 1
          ? atual.filter((i) => !(i.id === id && i.tamanho === t))
          : atual.map((i) => (i.id === id && i.tamanho === t ? { ...i, qtd } : i)),
      )
    },
    esvaziar: () => setSalvos([]),
  }
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export function useSacola() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useSacola precisa do SacolaProvider')
  return c
}
