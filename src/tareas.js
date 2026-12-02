// lógica de negocio pura
export function contarPendientes(tareas) {
  return tareas.filter((tarea) => !tarea.completada).length;
}

export function contarCompletadas(tareas) {
  return tareas.filter((tarea) => tarea.completada).length;
}

// Añadir una tarea
export function agregarTarea(tareas, texto) {
  const nuevaTarea = {
    id: Date.now(),
    texto,
    completada: false,
  };

  return [...tareas, nuevaTarea];
}

// Cambiar el estado de una tarea
export function toggleTarea(tareas, id) {
  return tareas.map((tarea) =>
    tarea.id === id
      ? { ...tarea, completada: !tarea.completada }
      : tarea
  );
}

// Borrar una tarea
export function borrarTarea(tareas, id) {
  return tareas.filter((tarea) => tarea.id !== id);
}

//Borrar todas las tareas completadas
export function borrarCompletadas(tareas) {
  return tareas.filter((tarea) => !tarea.completada);
} 



