document.addEventListener('click', (e) => {
    // 1. Crear el elemento que será la flor
    const flor = document.createElement('img');
    flor.src = 'flor.png'; // ¡Asegúrate que el nombre de archivo sea correcto!
    flor.classList.add('flor-animada');

    // 2. Colocar la flor donde se hizo clic/toque
    flor.style.left = `${e.clientX}px`;
    flor.style.top = `${e.clientY}px`;

    // 3. Añadir la flor al cuerpo de la página
    document.body.appendChild(flor);

    // 4. Eliminar la flor después de que termine la animación
    // (Ajusta el tiempo para que coincida con la duración de la animación en CSS)
    setTimeout(() => {
        flor.remove();
    }, 1000); // 1000 milisegundos = 1 segundo
});