import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Produto } from '../data/types'
import { buscarProdutos, produtosIniciais } from '../services/catalogo'

const Ctx = createContext<Produto[]>(produtosIniciais)

export function CatalogoProvider({ children }: { children: ReactNode }) {
  const [produtos, setProdutos] = useState(produtosIniciais)
  useEffect(() => {
    let ativo = true
    buscarProdutos()
      .then((p) => ativo && setProdutos(p))
      .catch((e) => console.error('Não foi possível atualizar o catálogo', e))
    return () => {
      ativo = false
    }
  }, [])
  return <Ctx.Provider value={produtos}>{children}</Ctx.Provider>
}

export const useCatalogo = () => useContext(Ctx)
