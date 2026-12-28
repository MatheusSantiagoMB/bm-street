# BM STREET

Site e loja da BM STREET, marca autoral de streetwear de Belo Horizonte.
React, TypeScript, Tailwind CSS e Vite. Publicado no GitHub Pages a cada envio para a branch `main`.

## Rodar no computador

```bash
npm install
npm run dev
```

## 1. Conectar seus contatos

Abra `src/config/site.ts` e preencha `instagram`, `whatsapp` e `email`.
No mesmo arquivo, `outrasLojas` lista as outras lojas de que você participa. Elas aparecem no rodapé:

```ts
outrasLojas: [{ nome: 'Nome da loja', url: 'https://www.site.com.br' }],
```

Com o WhatsApp preenchido, o botão de finalizar passa a abrir a conversa com o pedido já escrito.

## 2. Trocar as fotos

1. Coloque a foto em `fotos/` (JPG, PNG ou WebP, de preferência com 2000 px de largura ou mais).
2. Para substituir uma foto, use o mesmo nome do arquivo antigo. Para uma nova, escolha um nome sem espaços.
3. O site cria as versões leves sozinho ao rodar `npm run dev` ou `npm run build`.

Fotos de peças ficam melhores na vertical, proporção 3:4. As fotos fora dos produtos (hero, manifesto,
processo, editorial) são citadas pelo nome em `src/pages/Inicio.tsx` e `src/components/`.

Ao remover uma foto provisória, apague também o crédito dela em `src/data/creditos.json`.

## 3. Cadastrar peças

Edite `src/data/products.ts`. Cada bloco é uma peça, com nome, descrição, preço, categoria, imagens,
estoque por tamanho e status (`disponivel`, `esgotado` ou `em-breve`).
Use `exclusiva: true` e `novidade: true` para a peça aparecer nesses filtros.
As medidas ficam em `src/data/medidas.ts`.

## 4. Antes de abrir a loja

- `demonstracao: false` em `src/config/site.ts`
- Remover a linha `robots` do `index.html`, para o Google indexar o site
- Revisar os textos de `src/pages/Politicas.tsx`

## O que ainda precisa de um servidor

| Recurso | Situação hoje | O que falta |
| --- | --- | --- |
| Pix e cartão (Mercado Pago) | Não conectado. Nada é cobrado. | Uma API que guarde o Access Token, crie a cobrança e receba a confirmação. Ponto de encaixe: `src/services/pagamento.ts` |
| Registro de pedidos | O pedido vira uma mensagem de WhatsApp | Banco de dados e uma rota para salvar pedidos |
| Baixa de estoque | Manual, em `products.ts` | O mesmo banco, atualizado quando o pagamento é confirmado |
| Painel administrativo | Não existe | Login, banco de produtos e envio de imagens. O site lê tudo por `src/services/catalogo.ts`; basta trocar essa função |

Preço e estoque devem ser conferidos de novo no servidor ao criar a cobrança: o que vem do navegador pode ser alterado.

## Domínio próprio

Configure o domínio em Settings > Pages e troque `BASE_PATH` para `/` em `.github/workflows/deploy.yml`.
Atualize também o endereço da imagem `og:image` no `index.html`.
