
const imagenes = [
    {
        src:"imgs/Ingredientes-puestos.jpg",
        descripcion: "Ingredientes puestos en el bidón para comenzar la fermentación."
    },
    {
        src: "imgs/Primer trasvasado (primera vez).jpg",
        descripcion: "Primer trasvasado para separar sedimentos y mejorar la claridad."
    },
    {
        src: "imgs/Fermentación HM-Naranja.jpg",
        descripcion: "Fermentación del hidromiel de naranja."
    },
    {
        src: "imgs/inicio trasvasado HM naranja.png",
        descripcion: "Inicio del trasvasado del hidromiel de naranja."
    },
    {
        src: "imgs/Trasvasado final (mejor).png",
        descripcion: "Trasvasado final previo al embotellado."
    },
    {
        src: "imgs/Laque mejor me salió.png",
        descripcion: "Producto final listo para degustar."
    },
    {
        src: "imgs/Producto mas reciente.png",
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

let ultimaPosicion = window.scrollY;

const header = document.querySelector("header");
const btnArriba = document.getElementById("btn-arriba");

window.addEventListener("scroll", () => {

    let posicionActual = window.scrollY;

    /* Mostrar u ocultar el botón de subir */
    if (posicionActual < ultimaPosicion) {
        header.style.transform = "translateY(0)";
    } else {
        header.style.transform = "translateY(-100%)";
    }

    ultimaPosicion = posicionActual;

    /* Mostrar el botón de subir al hacer scroll hacia abajo */
    if (window.scrollY > 270) {
        btnArriba.classList.add("visible");
    } else {
        btnArriba.classList.remove("visible");
    }
});
