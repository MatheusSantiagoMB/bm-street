import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Foto } from '../components/Foto'
import { links } from '../config/site'
import { useSacola } from '../context/Sacola'
import { copiar, moeda, useTitulo } from '../lib/util'
import { formasPagamento, iniciarPagamento, pagamentoOnlineAtivo, type FormaPagamento } from '../services/pagamento'
import { resumoPedido, type Pedido } from '../services/pedido'

const opcao = 'flex min-h-14 cursor-pointer items-center gap-3 border border-preto/25 px-4 has-checked:border-preto has-checked:bg-preto has-checked:text-cru has-focus-visible:outline-2 has-focus-visible:outline-offset-2'

export default function Finalizar() {
  useTitulo('Finalizar pedido')
  const { itens, subtotal, alterar } = useSacola()
  const [f, setF] = useState({ nome: '', telefone: '', cep: '', endereco: '', observacao: '' })
  const [entrega, setEntrega] = useState<Pedido['entrega']>('envio')
  const [pagamento, setPagamento] = useState<FormaPagamento>('pix')
  const [resumo, setResumo] = useState('')
  const [aviso, setAviso] = useState('')
  const temWhats = links.whatsapp() !== null

  if (itens.length === 0)
    return (
      <div className="miolo secao">
        <h1 className="titulo text-[clamp(27px,5.4vw,86px)]">Sua sacola está vazia</h1>
        <p className="mt-6 text-lg">Escolha uma peça para começar o pedido.</p>
        <Link to="/colecao" className="botao mt-8 bg-preto text-cru hover:bg-oliva">Ver a coleção</Link>
      </div>
    )

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const pedido: Pedido = { ...f, entrega, pagamento, itens, subtotal }
    const texto = resumoPedido(pedido)
    setResumo(texto)
    if (pagamentoOnlineAtivo) {
      try {
        window.location.assign((await iniciarPagamento(pedido)).url)
      } catch {
        setAviso('Não foi possível abrir o pagamento. Nada foi cobrado. Tente de novo ou fale com a gente.')
      }
      return
    }
    const url = links.whatsapp(texto)
    if (url) {
      window.open(url, '_blank', 'noopener')
      setAviso('Abrimos o WhatsApp com o pedido escrito. Ele só chega até nós quando você enviar a mensagem. Nada foi cobrado.')
    } else {
      setAviso('Este pedido não foi enviado nem cobrado: o WhatsApp e o pagamento da loja ainda não foram conectados.')
    }
  }
  const campo = (k: keyof typeof f) => ({
    value: f[k],
    onChange: (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setResumo('') },
    className: 'campo',
  })

  return (
    <div className="miolo pb-28 pt-14">
      <h1 className="titulo text-[clamp(27px,5.4vw,86px)]">Finalizar pedido</h1>
      <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <form onSubmit={enviar} className="grid content-start gap-10">
          <fieldset className="grid gap-6 sm:grid-cols-2">
            <legend className="subtitulo mb-5 text-2xl">Seus dados</legend>
            <label>Nome completo<input required autoComplete="name" {...campo('nome')} /></label>
            <label>Telefone com DDD<input required type="tel" autoComplete="tel" minLength={10} {...campo('telefone')} /></label>
          </fieldset>

          <fieldset>
            <legend className="subtitulo mb-5 text-2xl">Entrega</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={opcao}><input type="radio" name="entrega" className="accent-oliva" checked={entrega === 'envio'} onChange={() => { setEntrega('envio'); setResumo('') }} />Receber em casa</label>
              <label className={opcao}><input type="radio" name="entrega" className="accent-oliva" checked={entrega === 'retirada'} onChange={() => { setEntrega('retirada'); setResumo('') }} />Combinar retirada</label>
            </div>
            {entrega === 'envio' && (
              <div className="mt-6 grid gap-6 sm:grid-cols-[150px_1fr]">
                <label>CEP<input required inputMode="numeric" autoComplete="postal-code" pattern="\d{5}-?\d{3}" title="8 números, como 30140-010" {...campo('cep')} /></label>
                <label>Endereço completo<input required autoComplete="street-address" {...campo('endereco')} /></label>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="subtitulo mb-5 text-2xl">Pagamento</legend>
            {!pagamentoOnlineAtivo && (
              <p className="mb-4 max-w-[60ch]">O pagamento online ainda não está conectado. Diga como prefere pagar e combinamos no atendimento. Nada é cobrado aqui.</p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {formasPagamento.map((p) => (
                <label key={p.id} className={opcao}><input type="radio" name="pagamento" className="accent-oliva" checked={pagamento === p.id} onChange={() => { setPagamento(p.id); setResumo('') }} />{p.nome}</label>
              ))}
            </div>
          </fieldset>

          <label>Observação (opcional)<textarea rows={2} {...campo('observacao')} /></label>

          <button className="botao min-h-14 bg-preto text-cru hover:bg-oliva">{temWhats ? 'Enviar pedido pelo WhatsApp' : 'Gerar resumo do pedido'}</button>

          {resumo && (
            <div role="status" className="bg-oliva p-6 text-cru">
              <p className="font-semibold">{aviso}</p>
              <pre className="my-5 whitespace-pre-wrap font-sans text-[15px]">{resumo}</pre>
              <button type="button" onClick={async () => setAviso((await copiar(resumo)) ? 'Resumo copiado.' : 'Não deu para copiar. Selecione o texto abaixo.')} className="botao bg-cru text-preto">Copiar resumo</button>
            </div>
          )}
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="subtitulo mb-4 text-2xl">Resumo</h2>
          <ul className="divide-y divide-preto/15 border-y border-preto/15">
            {itens.map((i) => (
              <li key={i.id + i.tamanho} className="grid grid-cols-[64px_1fr_auto] gap-4 py-4">
                <Foto nome={i.produto.imagens[0].nome} alt="" sizes="64px" className="aspect-[3/4] w-full" />
                <div>
                  <p className="font-semibold leading-snug">{i.produto.nome}</p>
                  <p className="text-[15px] text-grafite">Tamanho {i.tamanho}, {i.qtd} un.</p>
                  <button onClick={() => { alterar(i.id, i.tamanho, 0); setResumo('') }} className="link min-h-9 text-sm">Remover</button>
                </div>
                <p className="tabular-nums">{moeda(i.produto.preco * i.qtd)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex justify-between"><span>Frete</span><span>A combinar</span></p>
          <p className="mt-2 flex justify-between text-xl font-semibold"><span>Subtotal</span><span className="tabular-nums">{moeda(subtotal)}</span></p>
        </aside>
      </div>
    </div>
  )
}
