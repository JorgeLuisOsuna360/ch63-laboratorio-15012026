// Función para mostrar u ocultar la imagen motivacional
function mostrarImagenMotivacional() {
    const imagen = document.getElementById('imagenMotivacional');
    
    if (imagen.style.display === 'none' || imagen.style.display === '') {
        imagen.style.display = 'block';
    } else {
        imagen.style.display = 'none';
    }
}