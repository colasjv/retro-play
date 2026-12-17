import { Compra } from "./Compra.js";

const GASTOS_ENVIO = 4.99;
const ENVIO_GRATIS_DESDE = 50;

export class CompraConEnvio extends Compra {

    /**
     * Calcula si se tiene que pagar gastos de envio o no
     * @returns {number} - Dice si se pagan o no
     */
    calcularEnvio() {
        if (this.contarUnidades() === 0) {

            return 0;
        }
        if (super.calcularTotal() >= ENVIO_GRATIS_DESDE) {
            return 0;

        } else {
            return GASTOS_ENVIO;
        }

    }

    /**
     * 
     * @returns {Number} Calcula el total sumandole los gastos de envio
     */
    calcularTotal() {
        return super.calcularTotal() + this.calcularEnvio();
    }

}
