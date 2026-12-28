import { useId, useState, type FormEvent } from 'react'
import { links, site } from '../config/site'
import { copiar } from '../lib/util'
import { Externo } from './Footer'

const assuntos = ['Dúvida sobre uma peça', 'Sobre um pedido', 'Medidas e tamanhos', 'Parcerias', 'Outro assunto']

export function Contato({ nivel: H = 'h2' }: { nivel?: 'h1' | 'h2' }) {
  const id = useId()
  const [f, setF] = useState({ nome: '', contato: '', assunto: assuntos[0], mensagem: '' })
  const [status, setStatus] = useState('')
  const texto = `${f.assunto}\n\n${f.mensagem}\n\n${f.nome} (${f.contato})`

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const url = links.whatsapp(texto) ?? links.email(f.assunto, texto)
    if (url) {
      window.open(url, '_blank', 'noopener')
      setStatus('Abrimos a conversa com o texto pronto. Falta só você confirmar o envio por lá.')
      return
    }
    const aviso = 'A mensagem não foi enviada: o canal de atendimento da loja ainda não foi conectado.'
    setStatus(aviso)
    if (await copiar(texto)) setStatus(`${aviso} Copiamos o texto para você não perder.`)
  }
  const campo = (k: 'nome' | 'contato' | 'mensagem') => ({
    id: id + k,
    value: f[k],
    required: true,
    onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }),
    className: 'campo',
  })

  return (
    <section id="contato" className="secao bg-terra text-cru">
      <div className="miolo grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <H className="titulo text-[clamp(34px,5.8vw,92px)]">Chega mais</H>
          <p className="mt-6 max-w-[44ch] text-lg">
            Dúvida sobre medida, tecido, prazo ou um pedido em andamento? Quem responde é quem costura.
          </p>
          <dl className="mt-10 grid gap-5 text-lg">
            {[
              ['Instagram', links.instagram, `@${site.instagram}`],
              ['WhatsApp', links.whatsapp(), 'Chamar no WhatsApp'],
              ['E-mail', links.email(), site.email],
            ].map(([nome, href, rotulo]) => (
              <div key={nome} className="grid grid-cols-[110px_1fr] border-t border-cru/35 pt-4">
                <dt>{nome}</dt>
                <dd className="font-semibold">{href ? <Externo href={href}>{rotulo!}</Externo> : 'Em breve'}</dd>
              </div>
            ))}
          </dl>
        </div>
        <form onSubmit={enviar} className="grid content-start gap-7">
          <div className="grid gap-7 sm:grid-cols-2">
            <label htmlFor={id + 'nome'}>Nome<input {...campo('nome')} autoComplete="name" /></label>
            <label htmlFor={id + 'contato'}>E-mail ou telefone<input {...campo('contato')} /></label>
          </div>
          <label htmlFor={id + 'assunto'}>
            Assunto
            <select id={id + 'assunto'} value={f.assunto} onChange={(e) => setF({ ...f, assunto: e.target.value })} className="campo [&>option]:text-preto">
              {assuntos.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label htmlFor={id + 'mensagem'}>Mensagem<textarea {...campo('mensagem')} rows={4} /></label>
          <button className="botao justify-self-start bg-cru text-preto hover:bg-preto hover:text-cru">Enviar mensagem</button>
          <p role="status" className="min-h-6 font-medium">{status}</p>
        </form>
      </div>
    </section>
  )
}
