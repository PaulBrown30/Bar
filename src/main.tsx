import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './pages/App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import DettaglioProdotto from './pages/DettaglioProdotto.tsx'
import Ordine from './pages/Ordine.tsx'
import OrdiniDaRitirarePage from './pages/OrdiniDaRitirarePage.tsx'

const router = createBrowserRouter([
    {      
        path: "/",
        element: <App/>
    },
    {
        path: "/Ordine",
        element: <Ordine/>
    },
    {
        path: "/DettaglioProdotto/:id",
        element: <DettaglioProdotto/>
    },
    {
        path: "/OrdiniDaRitirare",
        element: <OrdiniDaRitirarePage/>
    },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <RouterProvider router={router}/>
  </StrictMode>,
)