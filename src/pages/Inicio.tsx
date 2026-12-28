import { Link } from 'react-router-dom'
import { Foto } from '../components/Foto'
import { ProdutoCompacto } from '../components/ProdutoCompacto'
import { useCatalogo } from '../context/Catalogo'
import { useTitulo } from '../lib/util'

/** Faixa de looks: [endereço da peça, posição da foto na galeria dela] */
const looks: [string, number][] = [
  ['camisa-esquina', 1],
  ['parka-serra', 0],
  ['camiseta-cal', 1],
  ['bomber-viaduto', 2],
]

function Hero() {
  return (
    <section className="relative flex h-[58svh] min-h-[380px] items-end overflow-hidden bg-preto text-cru md:h-[80svh] md:min-h-[520px]">
      <div className="hero-foto absolute inset-0 grid md:grid-cols-3">
        <div className="hidden overflow-hidden md:block">
          <Foto nome="bomber-oliva-3" alt="" prioridade sizes="34vw" className="size-full object-[50%_30%]" />
        </div>
        <div className="overflow-hidden">
          <Foto nome="bomber-oliva-1" alt="Modelo com bomber e calça cargo verde-oliva sob uma estrutura de concreto" prioridade sizes="(min-width:768px) 34vw, 100vw" className="size-full object-[40%_60%]" />
        </div>
        <div className="hidden overflow-hidden md:block">
          <Foto nome="bomber-oliva-2" alt="" prioridade sizes="34vw" className="size-full object-[50%_20%]" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-preto/85 via-transparent via-55% to-preto/45" />
      <div className="miolo relative pb-6 sm:pb-9">
        <h1 className="titulo whitespace-nowrap text-[clamp(30px,11.2vw,190px)]">BM STREET</h1>
        <p className="subtitulo mt-2 text-[clamp(15px,1.7vw,26px)] sm:mt-4">Feita em Minas. Criada para as ruas.</p>
      </div>
    </section>
  )
}

export default function Inicio() {
  useTitulo()
  const produtos = useCatalogo()
  return (
    <>
      <Hero />

      <section id="colecao" aria-label="Coleção" className="miolo pb-16 pt-5 lg:pb-24">
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-4 lg:grid-cols-4">
          {produtos.slice(0, 8).map((p) => <ProdutoCompacto key={p.id} produto={p} />)}
        </div>
        <div className="mt-12 text-center">
          <Link to="/colecao" className="botao border border-preto hover:bg-preto hover:text-cru">Ver toda a coleção</Link>
        </div>
      </section>

      <section aria-label="Looks" className="miolo grid grid-cols-2 gap-3 pb-5 sm:gap-4 lg:grid-cols-4">
        {looks.map(([slug, i]) => {
          const p = produtos.find((x) => x.slug === slug)
          const foto = p?.imagens[i]
          return p && foto && (
            <Link key={slug} to={`/produto/${slug}`} aria-label={`Ver ${p.nome}`} className="group block aspect-[4/5] overflow-hidden">
              <Foto nome={foto.nome} alt={foto.alt} sizes="(min-width:1024px) 24vw, 48vw" className="size-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </Link>
          )
        })}
      </section>

      <Link to="/sobre" className="group relative block h-[52svh] overflow-hidden bg-preto text-cru md:h-[88svh]">
        <Foto nome="bh-viaduto" alt="Viaduto Santa Tereza, com o Centro de Belo Horizonte ao fundo" sizes="100vw" className="size-full object-[50%_35%] contrast-110 grayscale transition-transform duration-1000 group-hover:scale-[1.02]" />
        <span className="absolute inset-0 bg-gradient-to-t from-preto/75 to-transparent to-50%" />
        <span className="miolo absolute inset-x-0 bottom-0 block pb-6 sm:pb-9">
          <span className="titulo block text-[clamp(26px,5vw,84px)]">Feita em BH</span>
          <span className="mt-2 inline-block text-lg underline underline-offset-4">Conheça a nossa história</span>
        </span>
      </Link>
    </>
  )
}
