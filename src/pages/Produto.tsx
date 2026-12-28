import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Dialogo } from '../components/Dialogo'
import { Foto } from '../components/Foto'
import { ProdutoCard } from '../components/ProdutoCard'
import { Tamanhos } from '../components/Tamanhos'
import { links, site } from '../config/site'
import { useCatalogo } from '../context/Catalogo'
import { useSacola } from '../context/Sacola'
import { medidas } from '../data/medidas'
import { categorias, type Produto, type Tamanho } from '../data/types'
import { disponibilidade, estoqueDe, moeda, totalEstoque, useTitulo } from '../lib/util'
import NaoEncontrada from './NaoEncontrada'

function Galeria({ produto }: { produto: Produto }) {
  const [i, setI] = useState(0)
  const fotos = produto.imagens
  const ir = (n: number) => setI((n + fotos.length) % fotos.length)
  return (
    <div
      role="group"
      aria-label={`Fotos de ${produto.nome}`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(i + 1)
        if (e.key === 'ArrowLeft') ir(i - 1)
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cinza/20">
        <Foto key={fotos[i].nome} nome={fotos[i].nome} alt={fotos[i].alt} prioridade sizes="(min-width:1024px) 56vw, 100vw" className="pagina size-full" />
        {fotos.length > 1 && (
          <div className="absolute bottom-0 right-0 flex bg-cru">
            <button onClick={() => ir(i - 1)} className="grid size-12 place-items-center" aria-label="Foto anterior"><ChevronLeft size={22} /></button>
            <button onClick={() => ir(i + 1)} className="grid size-12 place-items-center" aria-label="Próxima foto"><ChevronRight size={22} /></button>
          </div>
        )}
      </div>
      {fotos.length > 1 && (
        <div className="mt-3 flex gap-3">
          {fotos.map((f, n) => (
            <button key={f.nome} onClick={() => setI(n)} aria-label={`Ver foto ${n + 1}`} aria-current={n === i} className={`w-20 transition-opacity ${n === i ? 'ring-2 ring-preto ring-offset-2 ring-offset-cru' : 'opacity-65 hover:opacity-100'}`}>
              <Foto nome={f.nome} alt="" sizes="80px" className="aspect-[3/4] w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function GuiaMedidas({ produto, aberto, aoFechar }: { produto: Produto; aberto: boolean; aoFechar: () => void }) {
  const t = medidas[produto.categoria]
  return (
    <Dialogo aberto={aberto} aoFechar={aoFechar} rotulo="Guia de medidas" className="m-auto w-[min(600px,calc(100%-32px))] bg-cru text-preto">
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 className="subtitulo text-2xl">Guia de medidas</h2>
          <button onClick={aoFechar} className="-mr-3 -mt-3 grid size-12 place-items-center" aria-label="Fechar guia"><X size={24} strokeWidth={1.75} /></button>
        </div>
        <p className="mb-5 mt-1 text-grafite">
          Em centímetros, com a peça esticada sobre a mesa. Compare com uma roupa sua que veste bem.
          {site.demonstracao && ' Valores de exemplo.'}
        </p>
        <table className="w-full text-left text-[15px] tabular-nums sm:text-base">
          <thead>
            <tr className="border-b border-preto"><th className="py-2.5">Tam.</th>{t.colunas.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {(Object.keys(produto.estoque) as Tamanho[]).map((k) => (
              <tr key={k} className="border-b border-preto/15"><th className="py-2.5">{k}</th>{t.linhas[k]?.map((v, n) => <td key={n}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </Dialogo>
  )
}

function Detalhe({ produto: p }: { produto: Produto }) {
  useTitulo(p.nome)
  const { adicionar } = useSacola()
  const outros = useCatalogo().filter((o) => o.id !== p.id)
  const [tamanho, setTamanho] = useState<Tamanho | null>(null)
  const [avisar, setAvisar] = useState(false)
  const [guia, setGuia] = useState(false)
  const tem = totalEstoque(p) > 0
  const whats = links.whatsapp(`Oi! Tenho uma dúvida sobre a ${p.nome}.`)
  const relacionados = [...outros.filter((o) => o.categoria === p.categoria), ...outros.filter((o) => o.categoria !== p.categoria)].slice(0, 3)

  return (
    <>
      <div className="miolo pb-20 pt-6">
        <Link to="/colecao" className="mb-4 inline-flex min-h-11 items-center gap-1 text-[15px] hover:underline underline-offset-4"><ChevronLeft size={18} /> Coleção</Link>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Galeria produto={p} />
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-grafite">{categorias[p.categoria]}{p.exclusiva && ', peça exclusiva'}</p>
            <h1 className="titulo mt-2 text-[clamp(28px,3.5vw,54px)]">{p.nome}</h1>
            <p className="mt-4 text-2xl font-semibold tabular-nums">{moeda(p.preco)}</p>
            {site.demonstracao && <p className="mt-4 bg-oliva px-4 py-2.5 text-[15px] text-cru">Produto de exemplo. Ainda não está à venda.</p>}
            <p className="mt-6 max-w-[56ch] text-lg">{p.descricao}</p>

            <div className="mb-3 mt-8 flex items-center justify-between">
              <h2 className="font-semibold">Tamanho</h2>
              <button onClick={() => setGuia(true)} className="link min-h-11 text-[15px]">Guia de medidas</button>
            </div>
            <Tamanhos produto={p} valor={tamanho} aoMudar={(t) => { setTamanho(t); setAvisar(false) }} />
            <p role="status" className="min-h-7 pt-2 text-[15px] text-grafite">
              {avisar ? <span className="font-medium text-terra">Escolha um tamanho primeiro.</span>
                : tamanho ? `${estoqueDe(p, tamanho)} em estoque no tamanho ${tamanho}` : disponibilidade(p)}
            </p>
            <button
              disabled={!tem}
              onClick={() => (tamanho ? adicionar(p, tamanho) : setAvisar(true))}
              className="botao mt-3 min-h-14 w-full bg-preto text-cru hover:bg-oliva disabled:bg-cinza/25 disabled:text-grafite"
            >
              {tem ? 'Adicionar à sacola' : disponibilidade(p)}
            </button>
            {whats
              ? <a href={whats} target="_blank" rel="noreferrer" className="botao mt-2 w-full border border-preto/30 hover:border-preto">Tirar dúvida no WhatsApp</a>
              : <Link to="/contato" className="botao mt-2 w-full border border-preto/30 hover:border-preto">Tirar uma dúvida</Link>}

            <div className="mt-10 divide-y divide-preto/15 border-y border-preto/15">
              <details open className="py-4">
                <summary className="min-h-8 font-semibold">Composição e materiais</summary>
                <ul className="mt-2 list-disc pl-5">{p.materiais.map((m) => <li key={m}>{m}</li>)}</ul>
              </details>
              <details open className="py-4">
                <summary className="min-h-8 font-semibold">Como é feita</summary>
                <p className="mt-2">{p.producao}</p>
              </details>
              <details className="py-4">
                <summary className="min-h-8 font-semibold">Envio e trocas</summary>
                <p className="mt-2">O frete é combinado no atendimento. Veja as <Link to="/politicas" className="link">políticas da loja</Link>.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
      <section className="miolo pb-28">
        <h2 className="titulo mb-8 text-[clamp(26px,3.6vw,54px)]">Combina com</h2>
        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {relacionados.map((o) => <ProdutoCard key={o.id} produto={o} />)}
        </div>
      </section>
      <GuiaMedidas produto={p} aberto={guia} aoFechar={() => setGuia(false)} />
    </>
  )
}

export default function ProdutoPagina() {
  const { slug } = useParams()
  const p = useCatalogo().find((x) => x.slug === slug)
  return p ? <Detalhe key={p.id} produto={p} /> : <NaoEncontrada />
}
