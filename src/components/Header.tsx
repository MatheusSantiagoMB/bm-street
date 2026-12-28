import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { site } from '../config/site'
import { useSacola } from '../context/Sacola'
import { Dialogo } from './Dialogo'
import { Brises, Logo } from './Marca'

export const menu = [
  { para: '/', nome: 'Início' },
  { para: '/colecao', nome: 'Coleção' },
  { para: '/sobre', nome: 'Sobre a marca' },
  { para: '/contato', nome: 'Contato' },
]

export function Header() {
  const { pathname } = useLocation()
  const { quantidade, setAberta } = useSacola()
  const [rolou, setRolou] = useState(false)
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    const ver = () => setRolou(window.scrollY > 60)
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => window.removeEventListener('scroll', ver)
  }, [])
  useEffect(() => setMenuAberto(false), [pathname])

  const transparente = pathname === '/' && !rolou

  return (
    <>
      {site.demonstracao && (
        <p className="bg-oliva px-4 py-2 text-center text-[13px] text-cru sm:text-sm">
          Demonstração: peças, preços e fotos de exemplo
        </p>
      )}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${pathname === '/' ? '-mb-[68px]' : ''} ${
          transparente ? 'text-cru' : 'bg-cru text-preto shadow-[0_1px_0_rgb(21_21_21/0.12)]'
        }`}
      >
        <div className="miolo flex h-[68px] items-center justify-between gap-6">
          <Link to="/" aria-label="BM STREET, página inicial">
            <Logo className="text-lg sm:text-xl" />
          </Link>
          <nav aria-label="Principal" className="ml-auto hidden gap-8 md:flex">
            {menu.map((m) => (
              <NavLink
                key={m.para}
                to={m.para}
                className={({ isActive }) =>
                  `py-2 text-[15px] font-medium underline-offset-8 decoration-2 hover:underline ${isActive ? 'underline' : ''}`
                }
              >
                {m.nome}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center">
            <button
              onClick={() => setAberta(true)}
              className="relative grid size-12 place-items-center"
              aria-label={`Abrir sacola, ${quantidade} ${quantidade === 1 ? 'item' : 'itens'}`}
            >
              <ShoppingBag size={22} strokeWidth={1.75} />
              {quantidade > 0 && (
                <span className="absolute right-0.5 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-xs font-bold text-cru">
                  {quantidade}
                </span>
              )}
            </button>
            <button onClick={() => setMenuAberto(true)} className="-mr-3 grid size-12 place-items-center md:hidden" aria-label="Abrir menu">
              <Menu size={24} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <Dialogo
        aberto={menuAberto}
        aoFechar={() => setMenuAberto(false)}
        rotulo="Menu"
        className="gaveta h-dvh w-full overflow-hidden bg-preto text-cru"
      >
        <div className="miolo flex h-full flex-col">
          <div className="flex h-[68px] shrink-0 items-center justify-between">
            <Logo className="text-lg" />
            <button onClick={() => setMenuAberto(false)} className="-mr-3 grid size-12 place-items-center" aria-label="Fechar menu">
              <X size={26} strokeWidth={1.75} />
            </button>
          </div>
          <nav aria-label="Menu móvel" className="mt-10 grid gap-1">
            {menu.map((m) => (
              <Link key={m.para} to={m.para} onClick={() => setMenuAberto(false)} className="titulo py-3 text-[clamp(24px,8vw,48px)]">
                {m.nome}
              </Link>
            ))}
          </nav>
          <Brises className="-mx-6 mt-auto h-36 w-[calc(100%+48px)] shrink-0 text-oliva" linhas={8} />
        </div>
      </Dialogo>
    </>
  )
}
