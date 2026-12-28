import { Foto } from './Foto'

export function Manifesto({ nivel: H = 'h2' }: { nivel?: 'h1' | 'h2' }) {
  return (
    <section id="manifesto" className="secao overflow-hidden bg-preto text-cru">
      <div className="miolo">
        <H className="titulo text-[clamp(28px,7.6vw,128px)]">
          Mais que roupa.
          <br />
          Identidade.
        </H>
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-x-8 lg:mt-20">
          <div className="surge md:col-span-5 lg:col-span-4">
            <Foto nome="maquina-antiga" alt="Máquina de costura antiga sobre uma mesa de madeira" sizes="(min-width:768px) 38vw, 92vw" className="aspect-[3/4] w-full" />
          </div>
          <div className="md:col-span-7 lg:col-span-5 lg:pl-6">
            <p className="subtitulo text-[clamp(22px,2.2vw,32px)] !leading-[1.25]">
              A BM STREET nasce da paixão pela moda e da vontade de criar algo próprio.
            </p>
            <div className="mt-8 grid max-w-[58ch] gap-5 text-lg text-cru/85">
              <p>Cada peça carrega um processo, uma ideia e o cuidado de quem coloca a mão na massa.</p>
              <p>Da costura à criação, tudo começa com a vontade de transformar tecidos em identidade.</p>
              <p>
                Inspirada pelas ruas de Belo Horizonte e pela essência de Minas Gerais, a BM STREET acredita que vestir
                também é uma forma de expressão.
              </p>
              <p className="font-semibold text-cru">Não é sobre seguir tendências. É sobre construir sua própria identidade.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-12 lg:col-span-3 lg:grid-cols-1 lg:content-end">
            <Foto nome="ponto" alt="Mãos costurando um tecido claro com agulha e linha" sizes="(min-width:1024px) 23vw, 46vw" className="surge aspect-[4/3] w-full" />
            <Foto nome="alfaiate" alt="Mãos trabalhando um corte de lã sobre a mesa do ateliê" sizes="(min-width:1024px) 23vw, 46vw" className="surge aspect-[4/3] w-full lg:aspect-square" />
          </div>
        </div>
      </div>
    </section>
  )
}
