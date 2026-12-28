import { produtos } from '../data/products'
import type { Produto } from '../data/types'

/**
 * Única porta de entrada dos produtos. Hoje lê src/data/products.ts.
 * Com um banco de dados, troque só o corpo de buscarProdutos por um fetch à sua API:
 * nenhum componente precisa mudar.
 */
export async function buscarProdutos(): Promise<Produto[]> {
  return produtos
}

export const produtosIniciais: Produto[] = produtos
