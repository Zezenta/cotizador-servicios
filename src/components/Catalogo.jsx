import { CATEGORIAS } from '../data/servicios.js'
import ServicioCard from './ServicioCard.jsx'

// Filtros (categoría + búsqueda) y la grilla de servicios
export default function Catalogo({ servicios, categoria, setCategoria, busqueda, setBusqueda, enCotizacion, onAgregar }) {
  const texto = busqueda.trim().toLowerCase()
  const visibles = servicios.filter((s) =>
    (categoria === 'Todas' || s.categoria === categoria) &&
    (!texto || `${s.nombre} ${s.descripcion} ${s.categoria}`.toLowerCase().includes(texto)))

  return (
    <section aria-labelledby="titulo-catalogo">
      <h2 id="titulo-catalogo" className="h5 mb-3">1. Elige los servicios</h2>
      <div className="row g-2 mb-3">
        <div className="col-sm-7">
          <label htmlFor="busqueda" className="form-label small mb-1">Buscar</label>
          <input id="busqueda" type="search" className="form-control" placeholder="Ej.: impresión, logo, red…"
                 value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        <div className="col-sm-5">
          <label htmlFor="categoria" className="form-label small mb-1">Categoría</label>
          <select id="categoria" className="form-select" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option>Todas</option>
            {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {visibles.length === 0 ? (
        <div className="alert alert-warning" role="status">
          No hay servicios que coincidan con «{busqueda}». Prueba con otra palabra o elige «Todas».
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 g-3">
          {visibles.map((s) => (
            <div className="col" key={s.id}>
              <ServicioCard servicio={s} agregado={enCotizacion.includes(s.id)} onAgregar={() => onAgregar(s.id)} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
