# 🎮 Retro Play

Tienda online de videojuegos retro desarrollada con **JavaScript vanilla**, sin frameworks ni librerías.

**[Ver demo](https://colasjv.github.io/retro-play/)**

## Funcionalidades

- Catálogo cargado de forma asíncrona desde una API (JSON).
- Selección de unidades con control de stock: botones desactivados en los límites y productos agotados señalados.
- Resumen de la compra actualizado en tiempo real.
- Gastos de envío automáticos: 4,99 €, gratis a partir de 50 €.
- Mensajes de carga y de error si la API no responde.
- Diseño adaptable a móvil con Flexbox.

## Tecnologías

- HTML5 semántico
- CSS3 (Flexbox, variables CSS, media queries)
- JavaScript ES2022 (módulos, clases, herencia, `async`/`await`, `fetch`)

## Estructura

| Archivo | Responsabilidad |
| --- | --- |
| `productos.json` | Datos del catálogo (API) |
| `api.js` | Petición a la API y adaptación de los datos al modelo de la tienda |
| `Compra.js` | Lógica de la compra: unidades, validaciones, totales y resumen |
| `CompraConEnvio.js` | Extiende `Compra` para añadir el cálculo de los gastos de envío |
| `main.js` | Interfaz: renderizado del catálogo y del resumen, y eventos |

## Decisiones de diseño

- **Separación entre lógica e interfaz:** las clases no acceden al DOM. La interfaz solo consulta y pinta, lo que permite reutilizar y probar la lógica por separado.
- **Herencia para los gastos de envío:** `CompraConEnvio` sobrescribe `calcularTotal()` y reutiliza el cálculo de la clase base con `super`, sin modificarla.
- **Adaptación de los datos en un único punto:** `api.js` traduce el formato de la API al modelo de la aplicación, así que un cambio en la API solo afecta a ese archivo.

## Cómo ejecutarlo en local

El catálogo se carga con `fetch`, por lo que el proyecto necesita un servidor local:

1. Clona el repositorio.
2. Ábrelo con la extensión **Live Server** de VS Code (o cualquier servidor estático).

## Próximas mejoras

- Filtro por plataforma.
- Persistencia de la compra con `localStorage`.

## Autor

**Jaime Colás** · [GitHub](https://github.com/colasjv) 