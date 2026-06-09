
const imagenes = [
    {
        src:"img/Ingredientes-puestos.jpg",
        descripcion: "Ingredientes puestos en el bidón para comenzar la fermentación."
    },
    {
        src: "img/Primer trasvasado (primera vez).jpg",
        descripcion: "Primer trasvasado para separar sedimentos y mejorar la claridad."
    },
    {
        src: "img/Fermentación HM-Naranja.jpg",
        descripcion: "Fermentación del hidromiel de naranja."
    },
    {
        src: "img/inicio trasvasado HM naranja.png",
        descripcion: "Inicio del trasvasado del hidromiel de naranja."
    },
    {
        src: "img/Trasvasado final (mejor).png",
        descripcion: "Trasvasado final previo al embotellado."
    },
    {
        src: "img/Laque mejor me salió.png",
        descripcion: "Producto final listo para degustar."
    },
    {
        src: "img/Producto mas reciente.png",
        descripcion: "Lote mas reciente elaborado de forma artesanal."
    }
];

let indice = 0;

function actualizarImagen() {

    const imagen = document.getElementById("imagen");

    imagen.src = imagenes[indice].src;
    imagen.style.opacity = 1;

    document.getElementById("descripcion").textContent =
        imagenes[indice].descripcion;
}

function siguiente() {

    const imagen = document.getElementById("imagen");

    imagen.style.opacity = 0;

    setTimeout(() => {

        indice++;

        if (indice >= imagenes.length) {
            indice = 0;
        }

        actualizarImagen();

    }, 300);
}

function anterior() {

    const imagen = document.getElementById("imagen");

    imagen.style.opacity = 0;

    setTimeout(() => {

        indice--;

        if (indice < 0) {
            indice = imagenes.length - 1;
        }

        actualizarImagen();

    }, 300);
}