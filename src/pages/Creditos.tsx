import { Foto } from '../components/Foto'
import creditos from '../data/creditos.json'
import { useTitulo } from '../lib/util'

const cc: Record<string, string> = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'Unsplash License': 'https://unsplash.com/license',
}

export default function Creditos() {
  useTitulo('Créditos das fotos')
  return (
    <div className="miolo pb-28 pt-14">
      <h1 className="titulo text-[clamp(27px,5.4vw,86px)]">Créditos das fotos</h1>
      <p className="mt-6 max-w-[64ch] text-lg">
        As fotos deste site são provisórias e serão trocadas pelas da marca. Os modelos e ateliês que aparecem não têm
        ligação com a BM STREET. Algumas imagens foram recortadas, e as de Belo Horizonte aparecem em preto e branco.
      </p>
      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
        {Object.entries(creditos).map(([nome, c]) => (
          <li key={nome} className="text-[15px]">
            <Foto nome={nome} alt="" sizes="(min-width:1024px) 18vw, 46vw" className="mb-3 aspect-square w-full" />
            <a href={c.fonte} target="_blank" rel="noreferrer" className="link font-semibold">{c.autor}</a>
            <br />
            <a href={cc[c.licenca]} target="_blank" rel="noreferrer" className="text-grafite underline-offset-4 hover:underline">{c.licenca}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
