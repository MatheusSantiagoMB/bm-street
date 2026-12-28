import { useEffect } from 'react'
import type { Produto, Tamanho } from '../data/types'

const formato = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const moeda = (v: number) => formato.format(v)

export const estoqueDe = (p: Produto, t: Tamanho) => (p.status === 'disponivel' ? (p.estoque[t] ?? 0) : 0)
export const totalEstoque = (p: Produto) =>
  (Object.keys(p.estoque) as Tamanho[]).reduce((soma, t) => soma + estoqueDe(p, t), 0)

export function disponibilidade(p: Produto): string {
  if (p.status === 'em-breve') return 'Em breve'
  const total = totalEstoque(p)
  if (total === 0) return 'Esgotada'
  return total <= 2 ? 'Últimas unidades' : 'Disponível'
}

export function useTitulo(titulo?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | BM STREET` : 'BM STREET | Feita em Minas. Criada para as ruas.'
  }, [titulo])
}

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    return false
  }
}
