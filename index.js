
const input = document.getElementById("numeroImput");
const btn = document.getElementById("btn");
const output = document.getElementById("listahistorial");

btn.addEventListener("click", () => {
    const valor = input.value;

    try {
        const resultado = fizzBuzz(valor);
        agregarAlHistorial(`${resultado.data.input}: ${resultado.data.ouput}`);
        input.value = "";
    } catch (error) {
        alert(error.message);
        agregarAlHistorial(`error: ${valor) no es un número, true;
        }
    });

    function agregarAl Historial(texto, esError = false) {
        const li = document.createElement("li");
        li.textContent = texto;
        if (esError) li.style.color = "red";
        historial.appendChild(li);}
    }
});