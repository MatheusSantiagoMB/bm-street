import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { links, site } from '../config/site'
import { Brises, Logo } from './Marca'

const estilo = 'inline-flex min-h-9 items-center hover:underline underline-offset-4'

export function Externo({ href, children, className = 'link' }: { href: string | null; children: string; className?: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
  ) : (
    <span className="inline-flex min-h-9 items-center opacity-70">{children}: em breve</span>
  )
}

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="subtitulo mb-3 text-base sm:text-lg">{titulo}</h2>
      <ul className="text-cru/85">{children}</ul>
    </div>
  )
}

export function Footer() {
  const whats = links.whatsapp()
  return (
    <footer className="overflow-hidden bg-preto text-cru">
      <Brises className="h-20 w-full text-oliva/70 sm:h-28" linhas={5} />
      <div className="miolo pb-8 pt-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-4">
          <Coluna titulo="Loja">
            <li><Link to="/colecao" className={estilo}>Coleção</Link></li>
            <li><Link to="/finalizar" className={estilo}>Minha sacola</Link></li>
          </Coluna>
          <Coluna titulo="Outras lojas">
            {site.outrasLojas.length === 0 && <li className="flex min-h-9 items-center opacity-80">Em breve</li>}
            {site.outrasLojas.map((l) => (
              <li key={l.url}><Externo href={l.url} className={estilo}>{l.nome}</Externo></li>
            ))}
          </Coluna>
          <Coluna titulo="Institucional">
            <li><Link to="/sobre" className={estilo}>Sobre a marca</Link></li>
            <li><Link to="/contato" className={estilo}>Fale com a gente</Link></li>
            <li><Link to="/politicas" className={estilo}>Políticas da loja</Link></li>
            <li><Link to="/creditos" className={estilo}>Créditos das fotos</Link></li>
          </Coluna>
          <Coluna titulo="Redes">
            <li><Externo href={links.instagram} className={estilo}>Instagram</Externo></li>
            <li><Externo href={whats} className={estilo}>WhatsApp</Externo></li>
          </Coluna>
        </div>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-cru/20 pt-7">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-2 text-cru/85">{site.frase}</p>
          </div>
          <p className="text-sm text-cru/70">© {new Date().getFullYear()} BM STREET. Todos os direitos reservados.</p>
        </div>
      </div>
      {whats && (
        <a href={whats} target="_blank" rel="noreferrer" aria-label="Chamar no WhatsApp" className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full border border-cru/30 bg-preto text-cru hover:bg-oliva">
          <MessageCircle size={26} strokeWidth={1.75} />
        </a>
      )}
    </footer>
  )
}
