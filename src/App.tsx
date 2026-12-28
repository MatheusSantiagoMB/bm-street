import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { SacolaGaveta } from './components/SacolaGaveta'
import { DefsArco } from './components/Marca'
import Inicio from './pages/Inicio'
import Colecao from './pages/Colecao'
import ProdutoPagina from './pages/Produto'
import Sobre from './pages/Sobre'
import ContatoPagina from './pages/Contato'
import Finalizar from './pages/Finalizar'
import Politicas from './pages/Politicas'
import Creditos from './pages/Creditos'
import NaoEncontrada from './pages/NaoEncontrada'

function Rolagem() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const alvo = hash && document.getElementById(hash.slice(1))
    if (alvo) alvo.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#conteudo" className="botao fixed left-2 top-2 z-50 -translate-y-24 bg-cru text-preto focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <DefsArco />
      <Rolagem />
      <Header />
      <main id="conteudo" key={pathname} className="pagina min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/colecao" element={<Colecao />} />
          <Route path="/produto/:slug" element={<ProdutoPagina />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<ContatoPagina />} />
          <Route path="/finalizar" element={<Finalizar />} />
          <Route path="/politicas" element={<Politicas />} />
          <Route path="/creditos" element={<Creditos />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
      <SacolaGaveta />
    </>
  )
}
