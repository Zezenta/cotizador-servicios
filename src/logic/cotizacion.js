import { SERVICIOS, CUPONES } from '../data/servicios.js'

// Reglas de negocio de la cotización. Todo es una estimación: el precio final lo confirma el negocio.
export const DESCUENTO_VOLUMEN = { desde: 3, porcentaje: 10 } // 10 % en la línea si se piden 3 o más
export const RECARGO_URGENTE = 20                             // % sobre el subtotal si se pide entrega urgente

const redondear = (n) => Math.round(n * 100) / 100
export const dinero = (n) => `$${n.toFixed(2)}`

// Revisa un cupón y explica por qué no sirve (si es el caso)
export function validarCupon(codigo, subtotal) {
  const limpio = codigo.trim().toUpperCase()
  if (!limpio) return { valido: false, mensaje: '' }
  if (!/^[A-Z]+\d{1,2}$/.test(limpio)) return { valido: false, mensaje: 'El cupón solo lleva letras seguidas de un número, por ejemplo BIENVENIDO10.' }
  const cupon = CUPONES[limpio]
  if (!cupon) return { valido: false, mensaje: `El cupón ${limpio} no existe.` }
  if (subtotal < cupon.minimo) return { valido: false, mensaje: `El cupón ${limpio} se aplica desde ${dinero(cupon.minimo)} de subtotal.` }
  return { valido: true, codigo: limpio, porcentaje: cupon.porcentaje, mensaje: `Cupón ${limpio} aplicado: ${cupon.porcentaje} % de descuento.` }
}

// items: [{ id, cantidad, domicilio }]   opciones: { iva, urgente, cupon }
export function calcular(items, opciones) {
  const lineas = items
    .map((it) => {
      const s = SERVICIOS.find((x) => x.id === it.id)
      if (!s) return null
      const unitario = s.precio + (it.domicilio ? s.recargoDomicilio : 0)
      const bruto = redondear(unitario * it.cantidad)
      const descuento = it.cantidad >= DESCUENTO_VOLUMEN.desde ? redondear(bruto * DESCUENTO_VOLUMEN.porcentaje / 100) : 0
      return { ...it, servicio: s, unitario, bruto, descuento, total: redondear(bruto - descuento) }
    })
    .filter(Boolean)

  const subtotal = redondear(lineas.reduce((a, l) => a + l.total, 0))
  const descuentoVolumen = redondear(lineas.reduce((a, l) => a + l.descuento, 0))
  const cupon = validarCupon(opciones.cupon || '', subtotal)
  const descuentoCupon = cupon.valido ? redondear(subtotal * cupon.porcentaje / 100) : 0
  const base = redondear(subtotal - descuentoCupon)
  const recargoUrgente = opciones.urgente ? redondear(base * RECARGO_URGENTE / 100) : 0
  const baseImponible = redondear(base + recargoUrgente)
  const iva = redondear(baseImponible * (Number(opciones.iva) || 0) / 100)
  return { lineas, subtotal, descuentoVolumen, cupon, descuentoCupon, recargoUrgente, baseImponible, iva, total: redondear(baseImponible + iva) }
}

// Texto plano listo para copiar y pegar en WhatsApp o en un correo
export function textoCotizacion(c, opciones, nombre = 'Cotización preliminar') {
  const fecha = new Date().toLocaleDateString('es-EC')
  const filas = c.lineas.map((l) =>
    `• ${l.cantidad} x ${l.servicio.nombre}${l.domicilio ? ' (a domicilio)' : ''}: ${dinero(l.total)}` +
    (l.descuento ? ` (incluye -${dinero(l.descuento)} por volumen)` : ''))
  return [
    `${nombre} (${fecha})`,
    ...filas,
    `Subtotal: ${dinero(c.subtotal)}`,
    c.descuentoCupon ? `Cupón ${c.cupon.codigo}: -${dinero(c.descuentoCupon)}` : null,
    c.recargoUrgente ? `Entrega urgente (+${RECARGO_URGENTE} %): ${dinero(c.recargoUrgente)}` : null,
    `IVA ${opciones.iva} %: ${dinero(c.iva)}`,
    `TOTAL: ${dinero(c.total)}`,
    'Valores referenciales, sujetos a confirmación.',
  ].filter(Boolean).join('\n')
}
