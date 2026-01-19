// app.js

document.addEventListener('DOMContentLoaded', () => {
    // Referencia al formulario
    const searchForm = document.getElementById('searchForm');

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue al enviar
        
        const input = searchForm.querySelector('input');
        const valorBusqueda = input.value;

        if(valorBusqueda.trim() !== "") {
            alert(`Buscando recetas con: "${valorBusqueda}"... \n(Función en desarrollo, proximamente).`);
        } else {
            alert("Por favor ingresa un ingrediente.");
        }
    });
});