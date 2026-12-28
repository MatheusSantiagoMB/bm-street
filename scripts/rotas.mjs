// GitHub Pages não conhece as rotas do React: copia o index.html para cada endereço,
// para que links diretos (ex.: /produto/bomber-viaduto) abram normalmente.
import fs from 'node:fs'
import path from 'node:path'

const html = fs.readFileSync('dist/index.html', 'utf8')
const slugs = [...fs.readFileSync('src/data/products.ts', 'utf8').matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1])
const rotas = ['colecao', 'sobre', 'contato', 'finalizar', 'politicas', 'creditos', ...slugs.map((s) => `produto/${s}`)]
for (const rota of rotas) {
  fs.mkdirSync(path.join('dist', rota), { recursive: true })
  fs.writeFileSync(path.join('dist', rota, 'index.html'), html)
}
fs.writeFileSync('dist/404.html', html)
console.log(`${rotas.length} rotas geradas`)
