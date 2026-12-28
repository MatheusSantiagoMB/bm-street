// Lê fotos/*.{jpg,jpeg,png,webp} e gera versões leves em public/fotos + o índice src/data/fotos.json.
// Só reprocessa o que mudou. Rode com: npm run fotos
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ENTRADA = 'fotos'
const SAIDA = 'public/fotos'
const INDICE = 'src/data/fotos.json'
const LARGURAS = [480, 960, 1600]

fs.mkdirSync(SAIDA, { recursive: true })
const arquivos = fs.readdirSync(ENTRADA).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
const indice = {}

await Promise.all(
  arquivos.map(async (arquivo) => {
    const nome = path.parse(arquivo).name
    const origem = path.join(ENTRADA, arquivo)
    const { data, info } = await sharp(origem).rotate().toBuffer({ resolveWithObject: true })
    const larguras = [...new Set(LARGURAS.map((l) => Math.min(l, info.width)))]
    indice[nome] = { w: info.width, h: info.height, larguras }
    await Promise.all(
      larguras.map(async (l) => {
        const destino = path.join(SAIDA, `${nome}-${l}.webp`)
        if (fs.existsSync(destino) && fs.statSync(destino).mtimeMs > fs.statSync(origem).mtimeMs) return
        await sharp(data).resize(l).webp({ quality: 76 }).toFile(destino)
      }),
    )
  }),
)

const ordenado = Object.fromEntries(Object.entries(indice).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(INDICE, JSON.stringify(ordenado, null, 2) + '\n')
console.log(`${arquivos.length} fotos prontas em ${SAIDA}`)
