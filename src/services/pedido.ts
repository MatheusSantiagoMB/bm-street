import { moeda } from '../lib/util'
import type { ItemDetalhado } from '../context/Sacola'
import { formasPagamento, type FormaPagamento } from './pagamento'

export interface Pedido {
  nome: string
  telefone: string
  entrega: 'envio' | 'retirada'
  endereco: string
  cep: string
  pagamento: FormaPagamento
  observacao: string
  itens: ItemDetalhado[]
  subtotal: number
}

/** Texto do pedido, usado no WhatsApp e no botão de copiar. */
export function resumoPedido(p: Pedido): string {
  const linhas = [
    'Pedido BM STREET',
    '',
    ...p.itens.map((i) => `${i.qtd}x ${i.produto.nome} (${i.tamanho}): ${moeda(i.produto.preco * i.qtd)}`),
    '',
    `Subtotal: ${moeda(p.subtotal)}${p.entrega === 'envio' ? ' + frete a combinar' : ''}`,
    '',
    `Nome: ${p.nome}`,
    `Telefone: ${p.telefone}`,
    p.entrega === 'envio' ? `Envio para: ${p.endereco}, CEP ${p.cep}` : 'Retirada a combinar',
    `Prefiro pagar com: ${formasPagamento.find((f) => f.id === p.pagamento)?.nome}`,
  ]
  if (p.observacao) linhas.push(`Observação: ${p.observacao}`)
  return linhas.join('\n')
}
