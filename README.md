# Cotizador de servicios · Vite + React + Bootstrap

Trabajo Formativo 2 [RC], Desarrollo de Software, Unidad 3. ESPAM MFL. Autor: Véliz Zambrano José Miguel.

Interfaz solo frontend para que los clientes de un emprendimiento de **soporte técnico, impresión y diseño digital** (llamado aquí *TecnoPrint*, un nombre ficticio) armen una cotización preliminar antes de pedir atención.

- **Demo en línea:** https://cotizador-servicios-mu.vercel.app
- **Ejecutar en local:** `npm install` y luego `npm run dev` (abre http://localhost:5173)
- **Generar la versión de producción:** `npm run build` (crea la carpeta `dist/`)

## Funcionalidades

| Nivel | Qué hace |
|---|---|
| Base | Proyecto creado con Vite, con Bootstrap instalado por npm. Catálogo de **9 servicios** con nombre, descripción, categoría y precio unitario. Se pueden agregar y quitar servicios y cambiar cantidades. El subtotal, el IVA configurable y el total se actualizan al instante. |
| Intermedio | Filtro por categoría y búsqueda por palabra clave. **Reglas condicionales:** descuento del 10 % desde 3 unidades de un mismo servicio, recargo del 20 % por entrega urgente, recargo por servicio a domicilio y cupón con validación (formato, existencia y monto mínimo). La cotización se guarda en `localStorage`, y el botón **Limpiar** la reinicia. |
| Avanzado | Varios **borradores** guardados, con una tabla que compara sus totales y marca el más barato. Resumen **para copiar** (texto listo para WhatsApp o correo) y versión **para imprimir o guardar como PDF**. Estados vacíos y errores mostrados con alertas de Bootstrap. |

Estructura:

```
src/
  data/servicios.js        catálogo, categorías y cupones
  logic/cotizacion.js      reglas de cálculo (funciones puras, sin interfaz)
  hooks/useLocalStorage.js estado que se guarda en el navegador
  components/              Catalogo, ServicioCard, Cotizacion, Resumen, Escenarios
  App.jsx                  une los componentes y el estado
```

## Investigación previa

### 1. Herramienta de construcción frente a librería de estilos

**Vite** es una herramienta de construcción y servidor de desarrollo. Acelera el trabajo porque, mientras se programa, no empaqueta todo el proyecto. Sirve los archivos como módulos ES nativos, que el navegador pide a medida que los necesita, y con *Hot Module Replacement* recarga solo el componente que cambió, sin perder el estado de la página. Para producción usa Rollup y genera archivos minificados y con hash en `dist/`. Ese es el paso que ejecuta Vercel en cada despliegue.

**Bootstrap** es otra cosa: una librería de estilos y componentes (grilla, tarjetas, formularios, alertas, tablas). Frente a escribir CSS propio y frente a Tailwind:

| | Bootstrap | CSS propio | Tailwind |
|---|---|---|---|
| Velocidad para empezar | Alta: componentes listos | Baja: todo se escribe a mano | Media: hay que combinar utilidades |
| Diseño responsivo | Grilla de 12 columnas incluida | Se programan las `@media` a mano | Prefijos `sm:`, `md:`… |
| Aspecto | Se reconoce como "hecho con Bootstrap" | Totalmente propio | Propio, pero el HTML se llena de clases |
| Peso | ~230 kB de CSS completo (31 kB con gzip) | Solo lo que se escribe | Muy liviano: solo las clases usadas |
| Accesibilidad | Componentes con roles y foco ya resueltos | Depende de quien lo escribe | Depende de quien lo escribe |

**Limitación de Bootstrap:** carga estilos que la app no usa y personalizarlo a fondo exige Sass. En este proyecto compensa, porque el objetivo es una interfaz rápida y ordenada. Aquí se instaló con `npm install bootstrap` y se importó en `main.jsx`. Así Vite lo empaqueta junto con la app y no depende de un CDN externo.

### 2. Accesibilidad y diseño responsivo con Bootstrap

1. **Sistema de grilla:** `row`, `col-lg-7` / `col-lg-5` y `row-cols-1 row-cols-md-2`. En celular todo va en una columna. En tablet el catálogo pasa a dos columnas. En escritorio la cotización queda a la derecha y fija (`sticky-lg-top`) mientras se recorre el catálogo.
2. **Etiquetas en formularios:** cada campo tiene su `<label for>`. Donde la etiqueta no se ve (como la cantidad), se usa `visually-hidden`, para que el lector de pantalla siga leyéndola. Los botones que solo muestran un símbolo (`−`, `+`, `×`) llevan `aria-label`, por ejemplo "Quitar Diseño de logotipo".
3. **Estados de foco y validación:** se conservan los anillos de foco de Bootstrap, así que todo se puede usar solo con el teclado (Tab y Enter). El cupón usa `is-valid` / `is-invalid` con un mensaje de texto, y el error no se indica solo con color.
4. **Contraste y anuncios:** se usan los colores de Bootstrap 5.3 (`text-bg-*`), que ajustan el texto al fondo. El resumen tiene `aria-live="polite"`, así que el lector de pantalla anuncia el nuevo total. Las alertas usan `role="status"` o `role="alert"`.

### 3. Límites del frontend puro

**Lo que puede hacerse en el navegador:** cálculos de una *estimación* (subtotales, descuentos, IVA), filtros y búsquedas, validaciones de formato (un cupón con letras y número, cantidades entre 1 y 999) y guardar borradores en `localStorage`. Todo esto mejora la experiencia, porque responde al instante sin servidor.

**Riesgos de dejar precios y reglas solo en el cliente:**
- Todo el código y los datos se descargan al navegador. Cualquiera puede ver los **cupones válidos** en el JavaScript o cambiar los precios desde las herramientas de desarrollador.
- `localStorage` se puede editar a mano y no es un lugar seguro para guardar datos.
- Un cambio de precio obliga a publicar otra versión de la app.

Por eso la interfaz muestra la cotización como **preliminar** ("valores referenciales, sujetos a confirmación"). En un sistema real, el backend recalcularía el total con sus propios precios y validaría el cupón antes de aceptar un pedido.

### 4. Análisis comparativo: componentes reutilizables o un solo archivo

| Criterio | Esta solución (componentes) | Alternativa sin componentes reutilizables |
|---|---|---|
| Estructura | 5 componentes, la lógica en `cotizacion.js` y los datos en `servicios.js` | Un solo `App.jsx` (o un HTML con JS) que mezcla datos, cálculos y marcado |
| Tarjetas del catálogo | `ServicioCard` se escribe una vez y se usa 9 veces | El marcado de la tarjeta se repite 9 veces o se arma con cadenas de texto |
| Reglas de negocio | Funciones puras que se pueden probar sin interfaz. Los borradores reutilizan `calcular()` | Cálculos repetidos para la cotización actual y para cada borrador |
| Cambiar un precio o agregar un servicio | Solo se edita `servicios.js` | Hay que buscar en todo el archivo |
| Rendimiento percibido | React vuelve a dibujar solo lo que cambia. El total se actualiza al escribir | Con DOM manual hay que acordarse de actualizar cada parte a mano |
| Costo | Más archivos y la dependencia de React (~97 kB con gzip, contando Bootstrap JS) | Menos peso inicial, pero más difícil de mantener y de ampliar |

## Despliegue

Repositorio en GitHub conectado a Vercel. Vercel detecta Vite, ejecuta `npm run build` y publica `dist/`. Cada `git push` a `main` vuelve a desplegar el sitio.
