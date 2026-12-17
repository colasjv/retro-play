const URL_JUEGOS = "./productos.json";

export async function obtenerJuegos() {
    const respuesta = await fetch(URL_JUEGOS);

    if (!respuesta.ok) {
        throw new Error(`error ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    return datos.products.map(juego => ({
        sku: juego.SKU,
        titulo: juego.title,
        plataforma: juego.platform,
        precio: Number(juego.price),
        stock: juego.stock,
        unidades: 0
    }));
}


