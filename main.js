import { obtenerJuegos } from "./api.js";
import { CompraConEnvio } from "./CompraConEnvio.js";

let compra;

const nodoEstado = document.querySelector("#estado");
const nodoCatalogo = document.querySelector("#catalogo");
const nodoLineas = document.querySelector("#lineas");
const nodoEnvio = document.querySelector("#envio");
const nodoSubtotal = document.querySelector("#subtotal");
const nodoTotal = document.querySelector("#total");
const nodoBtn = document.querySelector("#btnVaciar");


/**
 * Se crean las tarjetas con los datos del juego
 * @param {string} juego 
 * @returns {string} Todos los datos y elementos para interactuar
 */
function crearTarjeta(juego) {

    const nodoFila = document.createElement("li");

    const nodoDatos = document.createElement("span");
    nodoDatos.textContent = `${juego.titulo} · ${juego.plataforma} · ${juego.precio.toFixed(2)} €`;

    const nodoBtnRestar = document.createElement("button");
    nodoBtnRestar.textContent = "-";

    const nodoUnidades = document.createElement("span");
    nodoUnidades.textContent = `${juego.unidades}`;

    const nodoBtnSumar = document.createElement("button");
    nodoBtnSumar.textContent = "+";

    const nodoStock = document.createElement("span");
    nodoStock.textContent = `Quedan ${juego.stock - juego.unidades}`;

    nodoBtnRestar.addEventListener("click", () => {
        compra.actualizarUnidades(juego.sku, juego.unidades - 1);
        pintarTienda();
    });

    nodoBtnSumar.addEventListener("click", () => {
        compra.actualizarUnidades(juego.sku, juego.unidades + 1);
        pintarTienda();
    });

    if (juego.unidades > 0) {
        nodoFila.classList.add("en-compra");
    }
    if (juego.unidades === 0) {
        nodoBtnRestar.disabled = true;
    }

    if (juego.unidades === juego.stock) {
        nodoFila.classList.add("agotado");
        nodoBtnSumar.disabled = true;
    }

    const nodoControles = document.createElement("div");
    nodoControles.classList.add("controles");


    nodoControles.appendChild(nodoBtnRestar);
    nodoControles.appendChild(nodoUnidades);
    nodoControles.appendChild(nodoBtnSumar);
    nodoFila.appendChild(nodoDatos);
    nodoFila.appendChild(nodoControles);
    nodoFila.appendChild(nodoStock);

    return nodoFila;


}

/**
 * 
 * @param {object} linea 
 * @returns {HTMLLIElement} Devuelve una línea con los datos del juego
 */
function crearLinea(linea) {
    const nodoLinea = document.createElement("li");
    nodoLinea.textContent = `${linea.unidades} x ${linea.titulo} · ${linea.subtotal} €`;

    return nodoLinea;
}


/**
 * Interactua con el DOM para pintar los elementos de la tienda
 */
function pintarTienda() {
    nodoCatalogo.innerHTML = "";
    for (const juego of compra.juegos) {
        nodoCatalogo.appendChild(crearTarjeta(juego))
    }

    nodoLineas.innerHTML = "";
    const lineas = compra.obtenerResumen().juegos;

    if (lineas.length === 0) {
        const nodoVacia = document.createElement("li");
        nodoVacia.textContent = "Tu compra esta vacía";
        nodoLineas.appendChild(nodoVacia);
    } else {
        for (const linea of lineas) {
            nodoLineas.appendChild(crearLinea(linea));
        }
    }

    const total = compra.calcularTotal();
    const envio = compra.calcularEnvio();

    const subtotal = total - envio;

    nodoSubtotal.textContent = `Subtotal: ${subtotal.toFixed(2)} €`;
    nodoEnvio.textContent = `Envío: ${envio === 0 ? "gratis" : `${envio.toFixed(2)} €`}`;
    nodoTotal.textContent = `Total: ${total.toFixed(2)} €`;

}

/**
 * Vacia el carrito
 */
function vaciarCompra() {
    compra.vaciar();
    pintarTienda();
}


async function iniciar() {
    nodoEstado.textContent = "Cargando catálogo...";
    try {
        const juegos = await obtenerJuegos();
        compra = new CompraConEnvio(juegos);
        pintarTienda();
        nodoEstado.textContent = "";
    } catch (error) {
        nodoEstado.textContent = "No se ha podido cargar el catálogo";
        console.error(error);
    }
}

nodoBtn.addEventListener("click", vaciarCompra);
iniciar();