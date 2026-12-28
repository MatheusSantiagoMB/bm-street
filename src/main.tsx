import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/hanken-grotesk'
import './index.css'
import App from './App'
import { CatalogoProvider } from './context/Catalogo'
import { SacolaProvider } from './context/Sacola'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CatalogoProvider>
        <SacolaProvider>
          <App />
        </SacolaProvider>
      </CatalogoProvider>
    </BrowserRouter>
  </StrictMode>,
)
