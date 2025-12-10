// Array para almacenar los números
let numeros = [];

// Solicitar 3 números al usuario
for (let i = 0; i < 3; i++) {
    let valor = parseFloat(prompt(`Ingrese el número ${i + 1}:`));

    // Validar que sea un número
    while (isNaN(valor)) {
        valor = parseFloat(prompt(`Valor no válido. Ingrese nuevamente el número ${i + 1}:`));
    }

    numeros.push(valor);
}

// Bubble sort
let cambiado;
do {
    cambiado = false;
    for (let i = 0; i < numeros.length - 1; i++) {
        if (numeros[i] > numeros[i + 1]) {
            let temp = numeros[i];
            numeros[i] = numeros[i + 1];
            numeros[i + 1] = temp;
            cambiado = true;
        }
    }
} while (cambiado);

// Obtener menor y mayor
let menor = numeros[0];
let mayor = numeros[numeros.length - 1];

// Mostrar resultados
let res = document.getElementById("resultado");

if (mayor === menor) {
    alert("Los tres números ingresados son idénticos.");
    res.innerHTML = `<p>Los tres números ingresados son <strong>idénticos</strong>.</p>`;
} else {
    alert(`El menor es: ${menor}\nEl mayor es: ${mayor}`);
    res.innerHTML = `
        <p><strong>Menor:</strong> ${menor}</p>
        <p><strong>Mayor:</strong> ${mayor}</p>
    `;
}
