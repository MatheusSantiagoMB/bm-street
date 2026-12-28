import { Link } from 'react-router-dom'
import { links, site } from '../config/site'
import { Brises, Logo } from './Marca'
import { menu } from './Header'

export function Externo({ href, children, className = 'link' }: { href: string | null; children: string; className?: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <span className="opacity-70">{children}: em breve</span>
  )
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-preto text-cru">
      <Brises className="h-28 w-full text-oliva/70 sm:h-40" linhas={7} />
      <div className="miolo pb-8 pt-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <Logo className="text-[clamp(26px,5vw,60px)]" />
            <p className="mt-5 max-w-sm text-lg text-cru/80">{site.frase}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
            <nav aria-label="Rodapé" className="grid content-start gap-3">
              {menu.map((m) => (
                <Link key={m.para} to={m.para} className="hover:underline underline-offset-4">
                  {m.nome}
                </Link>
              ))}
            </nav>
            <div className="grid content-start gap-3">
              <Externo href={links.instagram} className="hover:underline underline-offset-4">Instagram</Externo>
              <Externo href={links.whatsapp()} className="hover:underline underline-offset-4">WhatsApp</Externo>
              {site.outrasLojas.length > 0 && <p className="mt-4 font-semibold">Outras lojas</p>}
              {site.outrasLojas.map((l) => (
                <Externo key={l.url} href={l.url} className="hover:underline underline-offset-4">{l.nome}</Externo>
              ))}
            </div>
            <nav aria-label="Informações" className="grid content-start gap-3">
              <Link to="/politicas" className="hover:underline underline-offset-4">Políticas da loja</Link>
              <Link to="/creditos" className="hover:underline underline-offset-4">Créditos das fotos</Link>
            </nav>
          </div>
        </div>
        <p className="mt-16 border-t border-cru/20 pt-6 text-sm text-cru/70">
          © {new Date().getFullYear()} BM STREET. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
