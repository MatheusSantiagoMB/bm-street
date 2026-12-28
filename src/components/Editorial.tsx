import { Link } from 'react-router-dom'
import { useCatalogo } from '../context/Catalogo'
import { Foto } from './Foto'

/** Lugares em preto e branco, roupas em cor: a cidade é o cenário, a peça é o assunto. */
function Lugar({ foto, nome, alt, className, sizes }: { foto: string; nome: string; alt: string; className: string; sizes: string }) {
  return (
    <figure className={`surge relative overflow-hidden ${className}`}>
      <Foto nome={foto} alt={alt} sizes={sizes} className="absolute inset-0 size-full object-[50%_85%] contrast-110 grayscale" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-preto/80 to-transparent px-4 pb-3 pt-12 text-[15px] font-medium text-cru">{nome}</figcaption>
    </figure>
  )
}

function Peca({ slug, img, className, sizes }: { slug: string; img: number; className: string; sizes: string }) {
  const p = useCatalogo().find((x) => x.slug === slug)
  const foto = p?.imagens[img]
  if (!p || !foto) return null
  return (
    <Link to={`/produto/${slug}`} className={`surge group relative block overflow-hidden ${className}`}>
      <Foto nome={foto.nome} alt={foto.alt} sizes={sizes} className="absolute inset-0 size-full transition-transform duration-700 group-hover:scale-[1.03]" />
      <span className="absolute bottom-0 left-0 bg-cru px-4 py-2.5 text-[15px] font-semibold text-preto group-hover:underline underline-offset-4">{p.nome}</span>
    </Link>
  )
}

export function Editorial() {
  const meia = '(min-width:768px) 48vw, 92vw'
  const terco = '(min-width:768px) 32vw, 46vw'
  return (
    <section id="editorial" className="bg-oliva pb-[clamp(72px,10vw,150px)] pt-[clamp(72px,10vw,150px)] text-cru">
      <div className="miolo">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <h2 className="titulo text-[clamp(34px,8.4vw,140px)]">Nas ruas<br />de BH.</h2>
          <p className="max-w-[38ch] text-lg">A curva da Pampulha, o concreto do Centro, a sombra da Liberdade. A cidade entra no corte antes de entrar na foto.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
          <Lugar foto="bh-pampulha" nome="Igrejinha da Pampulha" alt="Arcos da Igreja São Francisco de Assis, na Pampulha" sizes={meia} className="col-span-2 aspect-[4/3] md:col-span-7 md:aspect-auto" />
          <Peca slug="bomber-viaduto" img={1} sizes={meia} className="col-span-2 aspect-[4/5] md:col-span-5" />

          <Peca slug="camiseta-concreto" img={0} sizes={terco} className="aspect-[2/3] md:col-span-4 md:aspect-[3/4]" />
          <Lugar foto="bh-niemeyer" nome="Edifício Niemeyer" alt="Fachada curva do Edifício Niemeyer, na Praça da Liberdade" sizes={terco} className="aspect-[2/3] md:col-span-4 md:aspect-[3/4]" />
          <Peca slug="camisa-esquina" img={0} sizes={terco} className="col-span-2 aspect-square md:col-span-4 md:aspect-[3/4]" />

          <Lugar foto="bh-viaduto" nome="Viaduto Santa Tereza" alt="Arco e mureta do Viaduto Santa Tereza, com o Centro ao fundo" sizes={meia} className="col-span-2 aspect-[4/3] md:col-span-6" />
          <Lugar foto="bh-jk" nome="Conjunto JK" alt="Os dois blocos do Conjunto JK vistos do alto" sizes={meia} className="col-span-2 aspect-[4/3] md:col-span-6" />

          <Lugar foto="bh-liberdade" nome="Praça da Liberdade" alt="Alameda de palmeiras-imperiais da Praça da Liberdade" sizes={meia} className="col-span-2 aspect-[4/3] md:col-span-7 md:aspect-auto" />
          <Peca slug="bomber-viaduto" img={2} sizes={meia} className="col-span-2 aspect-[4/5] md:col-span-5" />
        </div>
      </div>
    </section>
  )
}
