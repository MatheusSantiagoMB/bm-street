import { Link } from 'react-router-dom'
import { Carrossel } from '../components/Carrossel'
import { Contato } from '../components/Contato'
import { Editorial } from '../components/Editorial'
import { Foto } from '../components/Foto'
import { Manifesto } from '../components/Manifesto'
import { Processo } from '../components/Processo'
import { useCatalogo } from '../context/Catalogo'
import { useTitulo } from '../lib/util'

function Hero() {
  return (
    <section className="relative overflow-hidden md:flex md:h-[calc(100svh-36px)] md:min-h-[600px] md:items-end bg-preto text-cru">
      <div className="hero-foto relative grid aspect-[8/7] grid-cols-3 grid-rows-1 md:absolute md:inset-0 md:aspect-auto">
        <div className="relative overflow-hidden">
          <Foto nome="bomber-oliva-3" alt="" prioridade sizes="(min-width:768px) 34vw, 50vw" className="absolute inset-0 size-full object-[50%_30%]" />
        </div>
        <div className="relative overflow-hidden">
          <Foto nome="bomber-oliva-1" alt="Modelo com bomber e calça cargo verde-oliva sob uma estrutura de concreto" prioridade sizes="(min-width:768px) 34vw, 50vw" className="absolute inset-0 size-full object-[40%_55%]" />
        </div>
        <div className="relative overflow-hidden">
          <Foto nome="bomber-oliva-2" alt="" prioridade sizes="(min-width:768px) 34vw, 50vw" className="absolute inset-0 size-full object-[82%_20%] md:object-[50%_20%]" />
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 aspect-[8/7] bg-gradient-to-t from-preto via-preto/15 via-50% to-preto/35 md:inset-0 md:aspect-auto" />
      <div className="miolo relative -mt-[13vw] pb-9 sm:pb-12 md:mt-0">
        <h1 className="titulo whitespace-nowrap text-[clamp(30px,11.2vw,163px)]">BM STREET</h1>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="subtitulo text-[clamp(20px,2vw,30px)]">Feita em Minas. Criada para as ruas.</p>
            <p className="mt-2 max-w-[52ch] text-cru/90">
              Uma marca independente, onde a paixão pela moda encontra a autenticidade da produção autoral.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/#colecao" className="botao bg-cru uppercase text-preto hover:bg-oliva hover:text-cru">Conheça a coleção</Link>
            <Link to="/#manifesto" className="botao border border-cru uppercase hover:bg-cru hover:text-preto">Nossa história</Link>
          </div>
        </div>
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
      <section id="colecao" className="pb-16 pt-5 lg:pb-24">
        <h2 className="sr-only">Coleção</h2>
        <Carrossel produtos={produtos} />
        <div className="mt-9 text-center">
          <Link to="/colecao" className="botao border border-preto hover:bg-preto hover:text-cru">Ver toda a coleção</Link>
        </div>
      </section>
      <Manifesto />
      <Processo />
      <Editorial />
      <Contato />
    </>
  )
}
