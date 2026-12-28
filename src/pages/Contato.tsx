import { Contato } from '../components/Contato'
import { useTitulo } from '../lib/util'

export default function ContatoPagina() {
  useTitulo('Contato')
  return <Contato nivel="h1" />
}
