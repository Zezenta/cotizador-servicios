import { useState } from 'react'
import { calcular, dinero } from '../logic/cotizacion.js'

// Guarda varias cotizaciones (borradores) y compara sus totales
export default function Escenarios({ escenarios, setEscenarios, items, opciones, onCargar }) {
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')

  function guardar(e) {
    e.preventDefault()
    const n = nombre.trim()
    if (!items.length) return setError('Agrega al menos un servicio antes de guardar.')
    if (!n) return setError('Ponle un nombre al borrador.')
    if (escenarios.some((x) => x.nombre.toLowerCase() === n.toLowerCase())) return setError(`Ya existe un borrador llamado «${n}».`)
    setEscenarios([...escenarios, { id: Date.now(), nombre: n, items, opciones }])
    setNombre(''); setError('')
  }

  const totales = escenarios.map((e) => ({ ...e, calculo: calcular(e.items, e.opciones) }))
  const menor = totales.length > 1 ? Math.min(...totales.map((t) => t.calculo.total)) : null

  return (
    <section aria-labelledby="titulo-escenarios" className="card shadow-sm mt-3 no-imprimir">
      <div className="card-body">
        <h2 id="titulo-escenarios" className="h6">Borradores y comparación</h2>
        <form className="input-group input-group-sm" onSubmit={guardar} noValidate>
          <label htmlFor="nombre-borrador" className="visually-hidden">Nombre del borrador</label>
          <input id="nombre-borrador" className={`form-control ${error ? 'is-invalid' : ''}`} placeholder="Ej.: Opción económica"
                 value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <button className="btn btn-outline-primary" type="submit">Guardar</button>
          {error && <div className="invalid-feedback">{error}</div>}
        </form>

        {totales.length === 0 ? (
          <p className="small text-body-secondary mt-2 mb-0">Guarda dos o más borradores para comparar sus totales.</p>
        ) : (
          <div className="table-responsive mt-2">
            <table className="table table-sm table-hover align-middle small mb-0">
              <caption className="visually-hidden">Comparación de borradores</caption>
              <thead><tr><th scope="col">Borrador</th><th scope="col" className="text-end">Servicios</th><th scope="col" className="text-end">Total</th><th scope="col"><span className="visually-hidden">Acciones</span></th></tr></thead>
              <tbody>
                {totales.map((t) => (
                  <tr key={t.id} className={t.calculo.total === menor ? 'table-success' : ''}>
                    <td>{t.nombre}{t.calculo.total === menor && <span className="badge text-bg-success ms-1">más barato</span>}</td>
                    <td className="text-end">{t.items.length}</td>
                    <td className="text-end fw-semibold">{dinero(t.calculo.total)}</td>
                    <td className="text-end text-nowrap">
                      <button type="button" className="btn btn-link btn-sm p-0 me-2" onClick={() => onCargar(t)}>Abrir</button>
                      <button type="button" className="btn btn-link btn-sm p-0 text-danger" onClick={() => setEscenarios(escenarios.filter((x) => x.id !== t.id))}
                              aria-label={`Borrar ${t.nombre}`}>Borrar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
