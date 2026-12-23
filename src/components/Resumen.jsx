import { useState } from 'react'
import { RECARGO_URGENTE, dinero, textoCotizacion } from '../logic/cotizacion.js'

// Totales, copiar como texto e imprimir
export default function Resumen({ calculo, opciones }) {
  const [aviso, setAviso] = useState(null)
  const c = calculo
  const vacio = c.lineas.length === 0

  async function copiar() {
    try {
      await navigator.clipboard.writeText(textoCotizacion(c, opciones))
      setAviso({ tipo: 'success', texto: 'Cotización copiada. Ya puedes pegarla en WhatsApp o en un correo.' })
    } catch {
      setAviso({ tipo: 'danger', texto: 'El navegador no permitió copiar. Selecciona el texto de la vista previa y cópialo a mano.' })
    }
    setTimeout(() => setAviso(null), 4000)
  }

  const fila = (etiqueta, valor, clase = '') => (
    <div className={`d-flex justify-content-between ${clase}`}><span>{etiqueta}</span><span>{valor}</span></div>
  )
  return (
    <section aria-labelledby="titulo-resumen" className="card shadow-sm" id="resumen">
      <div className="card-body">
        <h2 id="titulo-resumen" className="h5">3. Resumen</h2>
        <div className="small" aria-live="polite">
          {fila('Subtotal', dinero(c.subtotal))}
          {c.descuentoVolumen > 0 && fila('Ahorro por volumen (ya incluido)', `−${dinero(c.descuentoVolumen)}`, 'text-success')}
          {c.descuentoCupon > 0 && fila(`Cupón ${c.cupon.codigo}`, `−${dinero(c.descuentoCupon)}`, 'text-success')}
          {c.recargoUrgente > 0 && fila(`Entrega urgente (+${RECARGO_URGENTE} %)`, dinero(c.recargoUrgente), 'text-danger')}
          {fila(`IVA (${opciones.iva} %)`, dinero(c.iva))}
          <hr className="my-2" />
          {fila('Total', dinero(c.total), 'fs-5 fw-bold')}
        </div>
        <div className="d-flex gap-2 mt-3 no-imprimir">
          <button type="button" className="btn btn-success btn-sm flex-fill" onClick={copiar} disabled={vacio}>Copiar texto</button>
          <button type="button" className="btn btn-outline-dark btn-sm flex-fill" onClick={() => window.print()} disabled={vacio}>Imprimir / PDF</button>
        </div>
        {aviso && <div className={`alert alert-${aviso.tipo} small py-2 mt-2 mb-0`} role="alert">{aviso.texto}</div>}
        {!vacio && (
          <details className="mt-3 no-imprimir">
            <summary className="small">Vista previa del texto</summary>
            <pre className="small bg-body-tertiary p-2 mt-2 mb-0 rounded">{textoCotizacion(c, opciones)}</pre>
          </details>
        )}
        <p className="small text-body-secondary mt-3 mb-0">Valores referenciales. El precio final se confirma al solicitar la atención.</p>
      </div>
    </section>
  )
}
