
import "./style.css";

import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea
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

btnTema.addEventListener("click", (e) => {
  console.log("Tipo de evento:", e.type);
  console.log("Elemento pulsado:", e.target);

  document.body.classList.toggle("oscuro");
});


// ==========================================
// 3. FORMULARIO PARA AÑADIR TAREAS
// ==========================================

const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");

form.addEventListener("submit", (e) => {

  // Evitamos que se recargue la página
  e.preventDefault();

  // Leemos y limpiamos el texto
  const texto = input.value.trim();

  // Comprobamos que no esté vacío
  if (!texto) {
    return;
  }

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
