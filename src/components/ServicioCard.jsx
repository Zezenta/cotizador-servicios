import { dinero } from '../logic/cotizacion.js'

const COLOR = { 'Soporte técnico': 'primary', 'Impresión': 'success', 'Diseño digital': 'warning' }

// Tarjeta reutilizable: se usa una vez por cada servicio del catálogo
export default function ServicioCard({ servicio, agregado, onAgregar }) {
  return (
    <article className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <span className={`badge text-bg-${COLOR[servicio.categoria] || 'secondary'} align-self-start mb-2`}>{servicio.categoria}</span>
        <h3 className="h6 card-title">{servicio.nombre}</h3>
        <p className="card-text small text-body-secondary flex-grow-1">{servicio.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-semibold">{dinero(servicio.precio)} <small className="text-body-secondary fw-normal">/ {servicio.unidad}</small></span>
          <button type="button" className={`btn btn-sm ${agregado ? 'btn-outline-secondary' : 'btn-primary'}`}
                  onClick={onAgregar} aria-label={`${agregado ? 'Sumar otra unidad de' : 'Agregar'} ${servicio.nombre}`}>
            {agregado ? '+1' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  )
}
