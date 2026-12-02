
import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas } from "./tareas.js";

// Función para pintar las tareas en pantalla
export function render() {

    // Seleccionamos la lista y el resumen
    const lista = document.querySelector("#lista");
    const resumen = document.querySelector("#resumen");

    // Vaciamos la lista antes de volver a pintarla
    lista.replaceChildren();

    // Recorremos todas las tareas del estado
    for (const tarea of estado.tareas) {

        // Creamos un elemento li
        const li = document.createElement("li");

        // Guardamos el identificador de la tarea
        li.dataset.id = String(tarea.id);

        // Si está completada, añadimos la clase CSS
        if (tarea.completada) {
            li.classList.add("completada");
        }

        // Creamos un span para el texto
        const span = document.createElement("span");
        span.textContent = tarea.texto;

        // Creamos el botón para completar
        const btnToggle = document.createElement("button");
        btnToggle.textContent = tarea.completada ? "Desmarcar" : "Completar";
        btnToggle.dataset.accion = "toggle";

        // Creamos el botón para borrar
        const btnBorrar = document.createElement("button");
        btnBorrar.textContent = "✕";
        btnBorrar.dataset.accion = "borrar";

        // Introducimos los elementos dentro del li
        li.append(span, btnToggle, btnBorrar);

        // Añadimos el li a la lista
        lista.append(li);
    }

    // Actualizamos el resumen
    const pendientes = contarPendientes(estado.tareas);
    const completadas = contarCompletadas(estado.tareas);

    resumen.textContent = `${completadas} completadas · ${pendientes} pendientes`;

const btnLimpiar = document.querySelector("#btn-limpiar");
btnLimpiar.disabled = completadas === 0;

}

