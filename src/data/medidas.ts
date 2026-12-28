import type { Categoria, Tamanho } from './types'

/** Medidas de EXEMPLO, em centímetros, com a peça esticada. Troque pelas suas. */
type Tabela = { colunas: string[]; linhas: Partial<Record<Tamanho, number[]>> }

const superior: Tabela = {
  colunas: ['Largura', 'Comprimento', 'Manga'],
  linhas: { PP: [50, 68, 20], P: [53, 70, 21], M: [56, 72, 22], G: [59, 74, 23], GG: [62, 76, 24] },
}

export const medidas: Record<Categoria, Tabela> = {
  camisetas: superior,
  camisas: {
    colunas: ['Largura', 'Comprimento', 'Ombro'],
    linhas: { PP: [52, 70, 44], P: [55, 72, 46], M: [58, 74, 48], G: [61, 76, 50], GG: [64, 78, 52] },
  },
  jaquetas: {
    colunas: ['Largura', 'Comprimento', 'Manga'],
    linhas: { PP: [55, 64, 60], P: [58, 66, 61], M: [61, 68, 62], G: [64, 70, 63], GG: [67, 72, 64] },
  },
  calcas: {
    colunas: ['Cintura', 'Quadril', 'Comprimento'],
    linhas: { PP: [35, 48, 100], P: [38, 51, 102], M: [41, 54, 104], G: [44, 57, 106], GG: [47, 60, 108] },
  },
}
