export class Compra {
    /**
     * 
     * @param {Object[]} juegos  catálogo de juegos 
     */
    constructor(juegos) {
        this.juegos = juegos;
    }

    /**
     * busca un juego en el catalogo
     * @param {string} sku - código del juego
     * @returns {object|undefined}el juego que tiene ese código
     */
    buscarJuego(sku) {
        return this.juegos.find(juego => juego.sku === sku);

    }


    /**
     * Actualiza las unidades que se seleccioanan
     * @param {string} sku - código del juego
     * @param {Number} unidades - cantidad que se selecciona de ese juego en concreto
     * @returns {Boolean} - true si han cambiado  
     */
    actualizarUnidades(sku, unidades) {
        const juego = this.buscarJuego(sku);
        if (!juego) {
            return false;
        }
        if (unidades < 0) {
            return false;
        }

        if (unidades > juego.stock) {
            return false;
        }

        juego.unidades = unidades;
        return true;


    }


    /**
     * 
     * @returns {Number}- Devuelve la cantidad de unidades seleccionadas independientemente del juego
     */
    contarUnidades() {
        let total = 0;
        for (const juego of this.juegos) {
            total += juego.unidades;
        }
        return total;
    }

    /**
     * Obtiene información sobre ese juego seleccionado
     * @param {string} sku 
     * @returns {Object|undefined} - Devuelve el código y las unidades seleccionadas de ese juego en concreto
     */
    obtenerInfoJuego(sku) {

        const juego = this.buscarJuego(sku);
        if (!juego) {
            return undefined;
        }

        return { sku: juego.sku, unidades: juego.unidades };
    }


    /**
     * Calcula el total de lo seleccionado
     * @returns {Number} - Devuelve la cantidad monetaria de lo que he seleccionado
     */
    calcularTotal() {
        let total = 0;
        for (const juego of this.juegos) {
            total += juego.precio * juego.unidades;
        }
        return total;
    }

    /**
     * Hacer un resumen con lo seleccionado
     * @returns {Object} - Devuelve un resumen con el total en € los juegos seleccionados con sus características y el subtotal por juego
     */
    obtenerResumen() {
        return {
            total: this.calcularTotal().toFixed(2),
            moneda: "€",
            juegos: this.juegos
                .filter(juego => juego.unidades > 0)
                .map(juego => ({
                    sku: juego.sku,
                    titulo: juego.titulo,
                    unidades: juego.unidades,
                    subtotal: (juego.precio * juego.unidades).toFixed(2)
                }))
        };
    }


    /**
     * Pone a 0 todas las unidades de los juegos
     */
    vaciar() {
        for (const juego of this.juegos) {
            this.actualizarUnidades(juego.sku, 0);
        }
    }
}


