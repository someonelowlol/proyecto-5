document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar todos los botones de estadísticas
    const buttons = document.querySelectorAll('.stat__button');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Obtener el tipo de estadística desde el atributo data-stat
            const statType = this.getAttribute('data-stat');
            // Encontrar el span de valor correspondiente
            const valueElement = document.getElementById(statType + '-value');
            // Obtener el valor actual como número
            let currentValue = parseInt(valueElement.textContent);

            // Incrementar o decrementar según el botón
            if (this.classList.contains('stat__button--plus')) {
                currentValue += 1;
            } else if (this.classList.contains('stat__button--minus')) {
                currentValue -= 1;
            }

            // Actualizar el texto del span
            valueElement.textContent = currentValue;
        });
    });
});