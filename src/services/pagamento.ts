import type { Pedido } from './pedido'

/**
 * PAGAMENTO AINDA NÃO CONECTADO.
 * O Mercado Pago (Pix e cartão) exige um servidor: o Access Token nunca pode ficar no site.
 * Quando houver um backend, faça iniciarPagamento chamar sua API, que cria a cobrança
 * e devolve a URL do checkout. Depois mude `ativo` para true.
 */
export const formasPagamento = [
  { id: 'pix', nome: 'Pix', ativo: false },
  { id: 'cartao', nome: 'Cartão de crédito', ativo: false },
] as const

export type FormaPagamento = (typeof formasPagamento)[number]['id']

export const pagamentoOnlineAtivo = formasPagamento.some((f) => f.ativo as boolean)

export async function iniciarPagamento(_pedido: Pedido): Promise<{ url: string }> {
  throw new Error('Pagamento online ainda não configurado. Veja src/services/pagamento.ts')
}
