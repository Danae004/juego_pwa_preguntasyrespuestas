let categoria = localStorage.getItem("categoria");
let lista = preguntas[categoria];
let puntaje = 0;
let indexActual = 0;

function mostrarPregunta() {
  const q = lista[indexActual];

  document.getElementById("pregunta").textContent = q.pregunta;

  const cont = document.getElementById("respuestas");
  cont.innerHTML = "";

  q.respuestas.forEach((r) => {
    const btn = document.createElement("button");
    btn.classList.add("btn-respuesta");
    // Mostrar directamente el texto de la respuesta
    btn.textContent = r.texto;
    btn.onclick = () => seleccionarRespuesta(btn, r);
    cont.appendChild(btn);
  });
}

function seleccionarRespuesta(btn, r) {
  // Deshabilitar todos los botones para evitar múltiples selecciones
  const botones = document.querySelectorAll('.btn-respuesta');
  botones.forEach(boton => {
    boton.disabled = true;
    boton.style.opacity = '0.7';
  });
  
  // Resaltar la respuesta seleccionada
  btn.style.backgroundColor = '#4CAF50';
  btn.style.color = 'white';
  
  // Mostrar los puntos obtenidos
  btn.textContent = `${r.texto} (+${r.puntos})`;
  
  // Sumar puntos al puntaje total
  puntaje += r.puntos;
  document.getElementById("puntaje").textContent = puntaje;
  
  // Esperar un momento y pasar a la siguiente pregunta
  setTimeout(nuevaPregunta, 1500);
}

function nuevaPregunta() {
  indexActual++;
  if (indexActual >= lista.length) {
    alert("¡Juego terminado! Puntaje final: " + puntaje);
    window.location.href = "index.html";
  } else {
    mostrarPregunta();
  }
}

window.onload = mostrarPregunta;