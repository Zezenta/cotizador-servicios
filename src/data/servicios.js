// Catálogo del emprendimiento. Precios unitarios en USD, sin IVA.
// recargoDomicilio: lo que se suma por unidad si el servicio se hace en el lugar del cliente.
export const SERVICIOS = [
  { id: 'mantenimiento', nombre: 'Mantenimiento preventivo de PC', categoria: 'Soporte técnico',
    descripcion: 'Limpieza interna, cambio de pasta térmica y revisión general del equipo.', precio: 20, unidad: 'equipo', recargoDomicilio: 5 },
  { id: 'formateo', nombre: 'Formateo e instalación de sistema', categoria: 'Soporte técnico',
    descripcion: 'Respaldo básico, instalación de Windows o Linux y programas esenciales.', precio: 25, unidad: 'equipo', recargoDomicilio: 5 },
  { id: 'redes', nombre: 'Configuración de red Wi-Fi', categoria: 'Soporte técnico',
    descripcion: 'Configuración de router, contraseña segura y conexión de dispositivos.', precio: 15, unidad: 'punto', recargoDomicilio: 5 },
  { id: 'bn', nombre: 'Impresión blanco y negro', categoria: 'Impresión',
    descripcion: 'Hoja A4 en papel bond de 75 g.', precio: 0.10, unidad: 'hoja', recargoDomicilio: 0 },
  { id: 'color', nombre: 'Impresión a color', categoria: 'Impresión',
    descripcion: 'Hoja A4 a color en papel bond de 75 g.', precio: 0.35, unidad: 'hoja', recargoDomicilio: 0 },
  { id: 'anillado', nombre: 'Anillado de documentos', categoria: 'Impresión',
    descripcion: 'Anillado plástico con portada transparente, hasta 150 hojas.', precio: 1.50, unidad: 'documento', recargoDomicilio: 0 },
  { id: 'logo', nombre: 'Diseño de logotipo', categoria: 'Diseño digital',
    descripcion: 'Tres propuestas, dos rondas de cambios y archivos en PNG y SVG.', precio: 40, unidad: 'logo', recargoDomicilio: 0 },
  { id: 'redes-sociales', nombre: 'Post para redes sociales', categoria: 'Diseño digital',
    descripcion: 'Diseño de una publicación para Instagram o Facebook.', precio: 8, unidad: 'post', recargoDomicilio: 0 },
  { id: 'tarjetas', nombre: 'Diseño de tarjetas de presentación', categoria: 'Diseño digital',
    descripcion: 'Diseño a doble cara listo para imprimir.', precio: 12, unidad: 'diseño', recargoDomicilio: 0 },
]

export const CATEGORIAS = [...new Set(SERVICIOS.map((s) => s.categoria))]

// Cupones válidos: código -> porcentaje de descuento y subtotal mínimo para aplicarlo
export const CUPONES = {
  BIENVENIDO10: { porcentaje: 10, minimo: 20 },
  ESTUDIANTE15: { porcentaje: 15, minimo: 40 },
}
