/**
 * SEUS DADOS. Preencha aqui e o site inteiro se atualiza.
 * Campo vazio ('') = o site mostra "Em breve" em vez de um link quebrado.
 */
export const site = {
  nome: 'BM STREET',
  frase: 'Feita em Minas. Criada para as ruas.',

  /** Só o usuário, sem @. Ex.: 'bmstreet' */
  instagram: '',
  /** Só números, com 55 e DDD. Ex.: '5531999999999' */
  whatsapp: '',
  /** Ex.: 'contato@bmstreet.com.br' */
  email: '',

  /**
   * Outras lojas de que você participa. Aparecem no rodapé de todas as páginas.
   * Ex.: [{ nome: 'Nome da loja', url: 'https://www.site.com.br' }]
   */
  outrasLojas: [] as { nome: string; url: string }[],

  /** true = mostra o aviso de demonstração no topo e nas peças. Mude para false ao cadastrar as peças reais. */
  demonstracao: true,
}

export const links = {
  instagram: site.instagram ? `https://instagram.com/${site.instagram}` : null,
  whatsapp: (texto = 'Oi! Vim pelo site da BM STREET.') =>
    site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}` : null,
  email: (assunto = 'Contato pelo site', corpo = '') =>
    site.email
      ? `mailto:${site.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
      : null,
}
