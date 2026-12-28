import { Link } from 'react-router-dom'
import { useTitulo } from '../lib/util'

export default function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <div className="miolo secao">
      <h1 className="titulo text-[clamp(28px,6.4vw,100px)]">Virou na esquina errada</h1>
      <p className="mt-6 text-lg">Esta página não existe ou mudou de endereço.</p>
      <Link to="/colecao" className="botao mt-8 bg-preto text-cru hover:bg-oliva">Voltar para a coleção</Link>
    </div>
  )
}
