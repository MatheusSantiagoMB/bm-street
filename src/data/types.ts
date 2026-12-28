export type Categoria = 'camisetas' | 'camisas' | 'calcas' | 'jaquetas'
export type Tamanho = 'PP' | 'P' | 'M' | 'G' | 'GG'
export type Status = 'disponivel' | 'esgotado' | 'em-breve'

export interface FotoRef {
  /** Nome do arquivo em /fotos, sem extensão */
  nome: string
  alt: string
}

export interface Produto {
  id: string
  /** Endereço da peça: /produto/slug */
  slug: string
  nome: string
  categoria: Categoria
  /** Em reais. Ex.: 189.9 */
  preco: number
  descricao: string
  materiais: string[]
  producao: string
  /** A primeira é a capa; a segunda aparece ao passar o mouse */
  imagens: FotoRef[]
  /** Unidades por tamanho. 0 = tamanho esgotado */
  estoque: Partial<Record<Tamanho, number>>
  status: Status
  exclusiva?: boolean
  novidade?: boolean
}

export const categorias: Record<Categoria, string> = {
  camisetas: 'Camisetas',
  camisas: 'Camisas',
  calcas: 'Calças',
  jaquetas: 'Jaquetas',
}
