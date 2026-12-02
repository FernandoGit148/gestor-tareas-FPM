
import "./style.css";

import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas
} from "./tareas.js";

import { render } from "./dom.js";

// ==========================================
// 1. PREPARAMOS EL TÍTULO
// ==========================================

const titulo = document.querySelector("h1");

titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

// Pintamos las tareas iniciales
render();


// ==========================================
// 2. BOTÓN DE MODO OSCURO
// ==========================================


const btnTema = document.querySelector("#btn-tema");

// Función para cambiar el tema
function cambiarTema() {

  document.body.classList.toggle("oscuro");

  // Cambiamos el texto del botón según el tema
  if (document.body.classList.contains("oscuro")) {
    btnTema.textContent = "☀️ Modo claro";
  } else {
    btnTema.textContent = "🌙 Modo oscuro";
  }
}

// Escuchamos el clic pasando la función SIN paréntesis
btnTema.addEventListener("click", cambiarTema);


// Pulsar Escape siempre vuelve al modo claro
document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    document.body.classList.remove("oscuro");

    btnTema.textContent = "🌙 Modo oscuro";
  }

});

// ==========================================
// 3. FORMULARIO PARA AÑADIR TAREAS
// ==========================================

const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {

  // Evitamos que se recargue la página
  e.preventDefault();

  // Leemos y limpiamos el texto
  const texto = input.value.trim();

  // Comprobamos que no esté vacío
  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

//Comprobamos si la tarea ya existe

const existe = estado.tareas.some(tarea =>
   tarea.texto.trim().toLowerCase() === texto.toLowerCase());

if(existe) {
  errorForm.textContent = "Esa tarea ya está en la lista.";
  input.focus();
  return;
}

//Si todo está correcto,borramos el mensaje de error
errorForm.textContent = ""; 

  // Añadimos la tarea al estado
  estado.tareas = agregarTarea(estado.tareas, texto);

  // Limpiamos el input
  input.value = "";

  // Recuperamos el foco
  input.focus();

  // Actualizamos la pantalla
  render();
});


// ==========================================
// 4. DELEGACIÓN DE EVENTOS
// ==========================================

const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {

  // Buscamos el botón pulsado
  const boton = e.target.closest("button[data-accion]");

  if (!boton) {
    return;
  }

  // Buscamos el li correspondiente
  const li = boton.closest("li");

  if (!li) {
    return;
  }

  // Obtenemos el ID y lo convertimos a número
  const id = Number(li.dataset.id);

  // Obtenemos la acción del botón
  const accion = boton.dataset.accion;

  // Si queremos completar o desmarcar
  if (accion === "toggle") {

    estado.tareas = toggleTarea(estado.tareas, id);
    render();

  // Si queremos borrar
  } else if (accion === "borrar") {

    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});
// ==========================================
// 5. BORRAR TAREAS COMPLETADAS
// ==========================================

const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", () => {

  // Borramos todas las tareas completadas
  estado.tareas = borrarCompletadas(estado.tareas);

  // Actualizamos la pantalla
  render();

});