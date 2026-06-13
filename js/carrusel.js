let indiceActual = 0;
const imagenes = document.querySelectorAll('.tira-imagenes img');
const totalImagenes = imagenes.length;

function mover(direccion) {
    const tira = document.getElementById('tira');
    
    // Calculamos el nuevo índice
    indiceActual += direccion;

    // Si llega al final, vuelve al principio, y viceversa
    if (indiceActual >= totalImagenes) {
        indiceActual = 0;
    } else if (indiceActual < 0) {
        indiceActual = totalImagenes - 1;
    }

    // Movemos la tira. El -20% es porque cada imagen ocupa 1/5 del total (100/5 = 20)
    let desplazamiento = indiceActual * -20; 
    tira.style.transform = `translateX(${desplazamiento}%)`;
}

function transformarimagen() {
    const img = document.getElementById('imagenAP');
    img.src="../cosas/enredados.png";

}
