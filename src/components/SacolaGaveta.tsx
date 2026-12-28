import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { useSacola } from '../context/Sacola'
import { moeda } from '../lib/util'
import { Dialogo } from './Dialogo'
import { Foto } from './Foto'
import { Simbolo } from './Marca'

export function SacolaGaveta() {
  const { itens, quantidade, subtotal, aberta, setAberta, alterar } = useSacola()
  const { pathname } = useLocation()
  useEffect(() => setAberta(false), [pathname])
  const fechar = () => setAberta(false)

  return (
    <Dialogo aberto={aberta} aoFechar={fechar} rotulo="Sacola" className="gaveta ml-auto h-dvh w-full max-w-[460px] bg-cru text-preto">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-preto/15 py-3 pl-6 pr-3">
          <h2 className="subtitulo text-xl">Sacola ({quantidade})</h2>
          <button onClick={fechar} className="grid size-12 place-items-center" aria-label="Fechar sacola"><X size={24} strokeWidth={1.75} /></button>
        </div>

        {itens.length === 0 ? (
          <div className="grid flex-1 place-content-center justify-items-center gap-6 px-8 text-center">
            <Simbolo className="h-14 text-cinza/50" />
            <p className="text-lg">Sua sacola está vazia.</p>
            <Link to="/colecao" onClick={fechar} className="botao bg-preto text-cru hover:bg-oliva">Conheça a coleção</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-preto/15 overflow-y-auto px-6">
              {itens.map((i) => (
                <li key={i.id + i.tamanho} className="grid grid-cols-[92px_1fr] gap-4 py-5">
                  <Link to={`/produto/${i.produto.slug}`} onClick={fechar}>
                    <Foto nome={i.produto.imagens[0].nome} alt={i.produto.nome} sizes="92px" className="aspect-[3/4] w-full" />
                  </Link>
                  <div className="flex flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold leading-snug">{i.produto.nome}</p>
                      <p className="shrink-0 tabular-nums">{moeda(i.produto.preco * i.qtd)}</p>
                    </div>
                    <p className="text-[15px] text-grafite">Tamanho {i.tamanho}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-preto/25">
                        <button onClick={() => alterar(i.id, i.tamanho, i.qtd - 1)} className="grid size-11 place-items-center" aria-label={`Diminuir ${i.produto.nome}`}><Minus size={16} /></button>
                        <span className="min-w-6 text-center tabular-nums" aria-live="polite">{i.qtd}</span>
                        <button disabled={i.qtd >= i.maximo} onClick={() => alterar(i.id, i.tamanho, i.qtd + 1)} className="grid size-11 place-items-center disabled:opacity-30" aria-label={`Aumentar ${i.produto.nome}`}><Plus size={16} /></button>
                      </div>
                      <button onClick={() => alterar(i.id, i.tamanho, 0)} className="grid size-11 place-items-center text-grafite hover:text-preto" aria-label={`Remover ${i.produto.nome}, tamanho ${i.tamanho}`}><Trash2 size={18} strokeWidth={1.75} /></button>
                    </div>
                    {i.qtd >= i.maximo && <p className="mt-1 text-sm text-terra">É tudo que temos neste tamanho.</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-preto/15 px-6 pb-6 pt-5">
              <p className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="tabular-nums">{moeda(subtotal)}</span></p>
              <p className="mb-4 text-sm text-grafite">Frete combinado no atendimento.</p>
              <Link to="/finalizar" onClick={fechar} className="botao w-full bg-preto text-cru hover:bg-oliva">Finalizar pedido</Link>
              <button onClick={fechar} className="botao mt-1 w-full">Continuar comprando</button>
            </div>
          </>
        )}
      </div>
    </Dialogo>
  )
}
