const imagenes = [
    "img/Primer trasvasado(primera vez).jpg",
    "img/Proceso trasvasado (antes).png",
    "img/Degustación de primer trasvasado ah.png",
    "img/Fermentando.jpg",
    "img/Fermentación HM-Naranja.jpg",
    "img/inicio trasvasado HM naranja.png",
    "img/Trasvasado final (mejor).png",
    "img/Laque mejor me salió.png"
];

let indice = 0;

function siguiente() {

    indice++;
    if (indice >= imagenes.length) {
        indice = 0;
    }

    document.getElementById("imagen").src = imagenes[indice];

}

function anterior() {
    indice--;
    if (indice < 0) {
        indice = imagenes.length - 1;
    }

    document.getElementById("imagen").src = imagenes[indice];


}

setInterval(siguiente, 5000);