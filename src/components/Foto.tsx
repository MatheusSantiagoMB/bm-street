import fotos from '../data/fotos.json'

const base = `${import.meta.env.BASE_URL}fotos/`
const indice = fotos as Record<string, { w: number; h: number; larguras: number[] }>

interface Props {
  /** Nome do arquivo em /fotos, sem extensão */
  nome: string
  alt: string
  sizes?: string
  className?: string
  /** Carrega já, sem esperar a rolagem. Use só no topo da página. */
  prioridade?: boolean
}

export function Foto({ nome, alt, sizes = '100vw', className = '', prioridade }: Props) {
  const f = indice[nome]
  if (!f) {
    console.warn(`Foto "${nome}" não encontrada. Coloque o arquivo em /fotos e rode npm run fotos.`)
    return <div role="img" aria-label={alt} className={`bg-cinza/30 ${className}`} />
  }
  return (
    <img
      src={`${base}${nome}-${f.larguras[Math.min(1, f.larguras.length - 1)]}.webp`}
      srcSet={f.larguras.map((l) => `${base}${nome}-${l}.webp ${l}w`).join(', ')}
      sizes={sizes}
      width={f.w}
      height={f.h}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      decoding="async"
      className={`bg-cinza/20 object-cover ${className}`}
    />
  )
}
