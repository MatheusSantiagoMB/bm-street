import { Foto } from './Foto'

/** Alturas decrescentes, como os arcos da Igrejinha da Pampulha. */
const etapas = [
  { nome: 'Ideia', texto: 'O conceito por trás de cada peça.', foto: 'croquis', alt: 'Croquis de roupas desenhados a lápis', altura: 'lg:h-[620px]' },
  { nome: 'Criação', texto: 'Escolha dos tecidos, modelagem e desenvolvimento.', foto: 'corte', alt: 'Tesoura cortando tecido escuro ao lado de uma fita métrica', altura: 'lg:h-[500px]' },
  { nome: 'Costura', texto: 'Produção manual e atenção aos detalhes.', foto: 'costura', alt: 'Mão guiando o tecido sob a agulha da máquina de costura', altura: 'lg:h-[410px]' },
  { nome: 'Resultado', texto: 'Uma peça autoral pronta para ganhar as ruas.', foto: 'bomber-oliva-1', alt: 'Modelo na rua com jaqueta bomber e calça cargo verde-oliva', altura: 'lg:h-[540px]' },
]

export function Processo() {
  return (
    <section id="processo" className="secao">
      <div className="miolo">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <h2 className="titulo text-[clamp(28px,4.7vw,76px)]">Da ideia à rua, pelas mesmas mãos</h2>
          <p className="max-w-[52ch] text-lg lg:justify-self-end">
            Aqui ninguém compra pronto para revender. Quem desenha a peça é quem corta, costura e confere o acabamento.
          </p>
        </div>
        <ol className="mt-14 grid grid-cols-2 items-end gap-x-3 gap-y-10 sm:gap-x-5 lg:mt-20 lg:grid-cols-[1.35fr_1.1fr_1fr_1.2fr]">
          {etapas.map((e, i) => (
            <li key={e.nome} className="grid grid-rows-[auto_1fr] self-stretch lg:content-end lg:self-end">
              <Foto nome={e.foto} alt={e.alt} sizes="(min-width:1024px) 28vw, 46vw" className={`arco surge h-[clamp(230px,62vw,480px)] w-full ${e.altura}`} />
              <div className="mt-0 border-t-2 border-preto pt-4 lg:min-h-32">
                <h3 className="subtitulo text-xl sm:text-2xl">{i + 1}. {e.nome}</h3>
                <p className="mt-1.5 max-w-[30ch] text-[16px] leading-snug text-grafite">{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
