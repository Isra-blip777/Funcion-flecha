// Espera a que todo el HTML cargue
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario");
    const resultado = document.getElementById("resultado");

    // Cuando se envíe el formulario
    formulario.addEventListener("submit", (event) => {
        event.preventDefault(); // Evita recargar la página

        // Obtener valores de las notas (convertir a número)
        const nota1 = parseFloat(document.getElementById("nota1").value) || 0;
        const nota2 = parseFloat(document.getElementById("nota2").value) || 0;
        const nota3 = parseFloat(document.getElementById("nota3").value) || 0;
        const nota4 = parseFloat(document.getElementById("nota4").value) || 0;
        const nota5 = parseFloat(document.getElementById("nota5").value) || 0;

        // Calcular promedio
        const promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

        // Mostrar resultado
        resultado.textContent = `El promedio de las notas es: ${promedio.toFixed(2)}`;
    });

    // Cuando se presione "Limpiar"
    formulario.addEventListener("reset", () => {
        resultado.textContent = "";
    });
});
