import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Bootstrap se instala con npm y Vite lo empaqueta junto con la app (no se usa CDN)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './estilos.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
