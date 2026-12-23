import { DESCUENTO_VOLUMEN, RECARGO_URGENTE, dinero } from '../logic/cotizacion.js'

// Líneas de la cotización y opciones (IVA, urgencia, cupón)
export default function Cotizacion({ calculo, opciones, setOpciones, onCantidad, onDomicilio, onQuitar, onLimpiar }) {
  const { lineas, cupon } = calculo
  return (
    <section aria-labelledby="titulo-cotizacion">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 id="titulo-cotizacion" className="h5 mb-0">2. Ajusta tu cotización</h2>
        {lineas.length > 0 && <button type="button" className="btn btn-sm btn-outline-danger" onClick={onLimpiar}>Limpiar</button>}
      </div>

      {lineas.length === 0 ? (
        <div className="alert alert-info" role="status">Tu cotización está vacía. Agrega servicios desde el catálogo.</div>
      ) : (
        <ul className="list-group mb-3">
          {lineas.map((l) => (
            <li className="list-group-item" key={l.id}>
              <div className="d-flex justify-content-between gap-2">
                <div>
                  <div className="fw-semibold small">{l.servicio.nombre}</div>
                  <div className="small text-body-secondary">{dinero(l.unitario)} / {l.servicio.unidad}</div>
                </div>
                <button type="button" className="btn-close" aria-label={`Quitar ${l.servicio.nombre}`} onClick={() => onQuitar(l.id)} />
              </div>
              <div className="d-flex flex-wrap align-items-center gap-2 mt-2">
                <label className="visually-hidden" htmlFor={`cant-${l.id}`}>Cantidad de {l.servicio.nombre}</label>
                <div className="input-group input-group-sm cantidad">
                  <button type="button" className="btn btn-outline-secondary" aria-label="Restar uno" onClick={() => onCantidad(l.id, l.cantidad - 1)}>−</button>
                  <input id={`cant-${l.id}`} type="number" min="1" max="999" className="form-control text-center"
                         value={l.cantidad} onChange={(e) => onCantidad(l.id, e.target.value)} />
                  <button type="button" className="btn btn-outline-secondary" aria-label="Sumar uno" onClick={() => onCantidad(l.id, l.cantidad + 1)}>+</button>
                </div>
                {l.servicio.recargoDomicilio > 0 && (
                  <div className="form-check form-switch small mb-0">
                    <input className="form-check-input" type="checkbox" role="switch" id={`dom-${l.id}`}
                           checked={!!l.domicilio} onChange={(e) => onDomicilio(l.id, e.target.checked)} />
                    <label className="form-check-label" htmlFor={`dom-${l.id}`}>A domicilio (+{dinero(l.servicio.recargoDomicilio)})</label>
                  </div>
                )}
                <span className="ms-auto fw-semibold">{dinero(l.total)}</span>
              </div>
              {l.descuento > 0 && <div className="small text-success mt-1">−{dinero(l.descuento)} por volumen ({DESCUENTO_VOLUMEN.porcentaje} % desde {DESCUENTO_VOLUMEN.desde} unidades)</div>}
            </li>
          ))}
        </ul>
      )}

      <div className="row g-2">
        <div className="col-5">
          <label htmlFor="iva" className="form-label small mb-1">IVA (%)</label>
          <input id="iva" type="number" min="0" max="30" className="form-control form-control-sm"
                 value={opciones.iva} onChange={(e) => setOpciones({ ...opciones, iva: Math.min(30, Math.max(0, Number(e.target.value) || 0)) })} />
        </div>
        <div className="col-7 d-flex align-items-end">
          <div className="form-check form-switch mb-1">
            <input className="form-check-input" type="checkbox" role="switch" id="urgente"
                   checked={opciones.urgente} onChange={(e) => setOpciones({ ...opciones, urgente: e.target.checked })} />
            <label className="form-check-label small" htmlFor="urgente">Entrega urgente, 24 h (+{RECARGO_URGENTE} %)</label>
          </div>
        </div>
        <div className="col-12">
          <label htmlFor="cupon" className="form-label small mb-1">Cupón promocional</label>
          <input id="cupon" type="text" className={`form-control form-control-sm ${opciones.cupon ? (cupon.valido ? 'is-valid' : 'is-invalid') : ''}`}
                 placeholder="Ej.: BIENVENIDO10" value={opciones.cupon} aria-describedby="cupon-ayuda"
                 onChange={(e) => setOpciones({ ...opciones, cupon: e.target.value })} />
          <div id="cupon-ayuda" className={cupon.valido ? 'valid-feedback' : 'invalid-feedback'}>{cupon.mensaje}</div>
        </div>
      </div>
    </section>
  )
}
