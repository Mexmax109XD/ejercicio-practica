// EJERCICIO (parte 2): tu primer script
//
// Meta: cada vez que alguien haga clic en el botón "Registrar emprendimiento",
// el número del contador debe subir de 1 en 1.
//
// Pasos:
//   1. Guarda en una variable el elemento con id "contador".
//   2. Guarda en otra variable el botón con id "btn-sumar".
//   3. Crea una variable "total" que parta en 0.
//   4. Escucha el clic del botón (addEventListener).
//   5. Dentro de la función: suma 1 a "total" y muestra el nuevo valor en pantalla.
//
// Pista: usa console.log(total) para comprobar que está sumando.
//
// Desafíos extra (si terminas antes):
//   - Agrega un segundo botón "Reiniciar" que vuelva el contador a 0.
//   - Cuando el total llegue a 10, muestra un mensaje: "¡Ya hay 10 emprendimientos!".
//   - Que el contador no pase de 50.


// Escribe tu código aquí abajo:

// 1 y 2. Seleccionar elementos del DOM
const contador = document.getElementById("contador");
const btnSumar = document.getElementById("btn-sumar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensaje = document.getElementById("mensaje");

// 3. Estado inicial y reglas
let total = 0;
const LIMITE_MAXIMO = 50;

function actualizarPantalla() {
  contador.textContent = total;

  if (mensaje) {
    if (total === 10) {
      mensaje.textContent = "¡Ya hay 10 emprendimientos!";
    } else if (total >= LIMITE_MAXIMO) {
      mensaje.textContent = `Se alcanzó el tope máximo de ${LIMITE_MAXIMO} emprendimientos.`;
    } else {
      mensaje.textContent = "";
    }
  }

  console.log("Total:", total);
}

// 4 y 5. Escuchar clic en "Registrar emprendimiento" y sumar de 1 en 1
btnSumar.addEventListener("click", () => {
  if (total < LIMITE_MAXIMO) {
    total += 1;
    actualizarPantalla();
  }
});

// Desafío extra: botón "Reiniciar"
if (btnReiniciar) {
  btnReiniciar.addEventListener("click", () => {
    total = 0;
    actualizarPantalla();
  });
}

// Inicializa el estado en pantalla al cargar
actualizarPantalla();

