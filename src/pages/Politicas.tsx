import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { useTitulo } from '../lib/util'

/** Revise e complete antes de vender. Só a regra dos 7 dias já é lei (CDC, art. 49). */
const politicas = [
  ['Trocas e devoluções', 'Comprou pelo site e se arrependeu? Você tem 7 dias corridos, a partir do recebimento, para desistir e receber o dinheiro de volta, como garante o artigo 49 do Código de Defesa do Consumidor. Os prazos para troca de tamanho ainda serão definidos.'],
  ['Envio e prazos', 'As peças são feitas em pequena quantidade. O frete e o prazo são combinados no atendimento, antes do pagamento.'],
  ['Pagamento', 'O pagamento online ainda não está conectado. Nenhum valor é cobrado neste site.'],
  ['Privacidade', 'A sacola fica salva só no seu navegador. O que você digita no pedido ou no contato não é guardado pelo site: vira uma mensagem que você mesmo envia.'],
]

export default function Politicas() {
  useTitulo('Políticas da loja')
  return (
    <div className="miolo pb-28 pt-14">
      <h1 className="titulo text-[clamp(27px,5.4vw,86px)]">Políticas da loja</h1>
      {site.demonstracao && <p className="mt-6 max-w-[60ch] bg-oliva px-5 py-3 text-cru">Versão inicial, para revisão antes da abertura da loja.</p>}
      <div className="mt-12 divide-y divide-preto/15 border-t border-preto/15">
        {politicas.map(([t, c]) => (
          <section key={t} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr]">
            <h2 className="subtitulo text-2xl">{t}</h2>
            <p className="max-w-[62ch] text-lg">{c}</p>
          </section>
        ))}
      </div>
      <Link to="/contato" className="botao mt-6 border border-preto hover:bg-preto hover:text-cru">Falar com a gente</Link>
    </div>
  )
}
