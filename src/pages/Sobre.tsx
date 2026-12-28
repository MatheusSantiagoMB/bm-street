import { Link } from 'react-router-dom'
import { Editorial } from '../components/Editorial'
import { Foto } from '../components/Foto'
import { Manifesto } from '../components/Manifesto'
import { Processo } from '../components/Processo'
import { useTitulo } from '../lib/util'

export default function Sobre() {
  useTitulo('Sobre a marca')
  return (
    <>
      <Manifesto nivel="h1" />
      <Processo />
      <Editorial />
      <section className="secao bg-terra text-cru">
        <div className="miolo grid items-center gap-12 md:grid-cols-2 lg:gap-24">
          <Foto nome="bh-baile" alt="Marquise ondulada da Casa do Baile, na Pampulha" sizes="(min-width:768px) 46vw, 92vw" className="arco aspect-[4/5] w-full contrast-110 grayscale" />
          <div>
            <h2 className="titulo text-[clamp(28px,4.1vw,64px)]">BH está no desenho</h2>
            <div className="mt-7 grid max-w-[54ch] gap-5 text-lg">
              <p>Nosso símbolo é uma sequência de arcos, como os da Igrejinha da Pampulha. As linhas onduladas que aparecem pelo site vêm da fachada do Edifício Niemeyer, na Praça da Liberdade.</p>
              <p>As cores também são daqui: o concreto, a terra, o verde da serra e o branco de parede caiada.</p>
              <p>Minas está na forma, sem precisar estar escrita na estampa.</p>
            </div>
            <Link to="/colecao" className="botao mt-9 bg-cru text-preto hover:bg-preto hover:text-cru">Conheça a coleção</Link>
          </div>
        </div>
      </section>
    </>
  )
}
