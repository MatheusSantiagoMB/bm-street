import { Loja } from '../components/Loja'
import { useTitulo } from '../lib/util'

export default function Colecao() {
  useTitulo('Coleção')
  return (
    <div className="miolo pb-28 pt-14 lg:pt-20">
      <h1 className="titulo text-[clamp(42px,9vw,150px)]">Coleção</h1>
      <p className="mb-10 mt-5 max-w-[52ch] text-lg">Peças em pequena quantidade, cortadas e costuradas em Belo Horizonte.</p>
      <Loja />
    </div>
  )
}
