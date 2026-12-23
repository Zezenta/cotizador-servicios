import { useState } from 'react'
import { SERVICIOS } from './data/servicios.js'
import { calcular } from './logic/cotizacion.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import Catalogo from './components/Catalogo.jsx'
import Cotizacion from './components/Cotizacion.jsx'
import Resumen from './components/Resumen.jsx'
import Escenarios from './components/Escenarios.jsx'

const OPCIONES_INICIALES = { iva: 15, urgente: false, cupon: '' }

export default function App() {
  // La cotización actual, las opciones y los borradores se guardan en localStorage
  const [items, setItems] = useLocalStorage('cotizador.items', [])
  const [opciones, setOpciones] = useLocalStorage('cotizador.opciones', OPCIONES_INICIALES)
  const [escenarios, setEscenarios] = useLocalStorage('cotizador.escenarios', [])
  const [categoria, setCategoria] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')

  const calculo = calcular(items, opciones)

  const agregar = (id) => setItems((prev) => prev.some((i) => i.id === id)
    ? prev.map((i) => (i.id === id ? { ...i, cantidad: Math.min(999, i.cantidad + 1) } : i))
    : [...prev, { id, cantidad: 1, domicilio: false }])
  const cambiarCantidad = (id, valor) => {
    const n = Math.floor(Number(valor))
    if (!Number.isFinite(n)) return
    if (n < 1) return setItems((prev) => prev.filter((i) => i.id !== id))
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, cantidad: Math.min(999, n) } : i)))
  }
  const cambiarDomicilio = (id, domicilio) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, domicilio } : i)))
  const quitar = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const limpiar = () => { setItems([]); setOpciones(OPCIONES_INICIALES) }
  const cargar = (e) => { setItems(e.items); setOpciones(e.opciones) }

  return (
    <>
      <nav className="navbar bg-dark border-bottom no-imprimir" data-bs-theme="dark">
        <div className="container">
          <span className="navbar-brand fw-semibold">TecnoPrint <span className="fw-light">· Cotizador</span></span>
          <span className="navbar-text small d-none d-sm-inline">Soporte técnico · Impresión · Diseño digital</span>
        </div>
      </nav>

      <main className="container py-4">
        <header className="mb-4 no-imprimir">
          <h1 className="h3">Arma tu cotización preliminar</h1>
          <p className="text-body-secondary mb-0">Elige los servicios, ajusta cantidades y opciones, y copia o imprime el resumen antes de solicitar atención.</p>
        </header>

        <div className="row g-4">
          <div className="col-lg-7 no-imprimir">
            <Catalogo servicios={SERVICIOS} categoria={categoria} setCategoria={setCategoria}
                      busqueda={busqueda} setBusqueda={setBusqueda}
                      enCotizacion={items.map((i) => i.id)} onAgregar={agregar} />
          </div>
          <div className="col-lg-5">
            <div className="sticky-lg-top pt-lg-2" style={{ top: '1rem' }}>
              <div className="no-imprimir mb-3">
                <Cotizacion calculo={calculo} opciones={opciones} setOpciones={setOpciones}
                            onCantidad={cambiarCantidad} onDomicilio={cambiarDomicilio} onQuitar={quitar} onLimpiar={limpiar} />
              </div>
              <div className="solo-imprimir mb-3">
                <h1 className="h4">TecnoPrint · Cotización preliminar</h1>
                <p className="small mb-2">Fecha: {new Date().toLocaleDateString('es-EC')}</p>
                <table className="table table-sm small">
                  <thead><tr><th>Servicio</th><th className="text-end">Cant.</th><th className="text-end">Total</th></tr></thead>
                  <tbody>{calculo.lineas.map((l) => (
                    <tr key={l.id}><td>{l.servicio.nombre}{l.domicilio ? ' (a domicilio)' : ''}</td><td className="text-end">{l.cantidad}</td><td className="text-end">${l.total.toFixed(2)}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <Resumen calculo={calculo} opciones={opciones} />
              <Escenarios escenarios={escenarios} setEscenarios={setEscenarios} items={items} opciones={opciones} onCargar={cargar} />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-top py-3 text-center small text-body-secondary no-imprimir">
        Proyecto académico · Desarrollo de Software · ESPAM MFL · Véliz Zambrano José Miguel
      </footer>
    </>
  )
}
