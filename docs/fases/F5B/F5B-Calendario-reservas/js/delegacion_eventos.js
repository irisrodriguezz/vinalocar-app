const tablaCalendario = document.getElementById("tablaCalendario");
const campoFecha = document.getElementById("fechaRecogida");
const mensajeCalendario = document.getElementById("mensajeCalendario");
const franjasDia = document.getElementById("franjasDia");

// 1) Funciones de ayuda

// Devuelve la celda del día sobre el que ha ocurrido el evento, o null
function buscarDia(evento) {
  return evento.target.closest("td[data-fecha]");
}

// Un día se puede reservar si le queda alguna franja libre
function esReservable(celda) {
  return celda.dataset.estado === "disponible" || celda.dataset.estado === "parcial";
}

// Convierte "2027-01-07" en "07 de enero de 2027"
function formatearFecha(fechaTexto) {
  const partes = fechaTexto.split("-");
  const nombreMes = MESES[Number(partes[1]) - 1].toLowerCase();
  return `${partes[2]} de ${nombreMes} de ${partes[0]}`;
}

// Muestra un aviso dentro de la página
function mostrarAviso(texto) {
  mensajeCalendario.textContent = texto;
  mensajeCalendario.classList.add("alert", "alert-danger", "py-2");
}

function borrarAviso() {
  mensajeCalendario.textContent = "";
  mensajeCalendario.classList.remove("alert", "alert-danger", "py-2");
}

// Muestra las franjas que quedan libres ese día
function mostrarFranjasLibres(fechaTexto) {
  const ocupadas = obtenerReservas(fechaTexto).map(function (reserva) {
    return reserva.franja;
  });
  const libres = recurso.franjas.filter(function (franja) {
    return !ocupadas.includes(franja);
  });
  franjasDia.textContent = `Franjas libres el ${formatearFecha(fechaTexto)}: ${libres.join(", ")}`;
}

// 2) Selección de un día
function seleccionarDia(celda) {
  const anterior = tablaCalendario.querySelector(".seleccionado");
  if (anterior) {
    anterior.classList.remove("seleccionado");
  }
  celda.classList.remove("resaltado");
  celda.classList.add("seleccionado");

  fechaSeleccionada = celda.dataset.fecha;
  campoFecha.value = fechaSeleccionada;
  borrarAviso();
  mostrarFranjasLibres(fechaSeleccionada);
  console.log(`Día seleccionado: ${formatearFecha(fechaSeleccionada)}`);
}

// 3) Manejadores en la tabla
tablaCalendario.addEventListener("click", function (evento) {
  const celda = buscarDia(evento);
  if (!celda) {
    return;
  }
  if (esReservable(celda)) {
    seleccionarDia(celda);
    return;
  }

  let motivo = "Completo: no quedan franjas libres";
  if (celda.dataset.estado === "noDisponible") {
    motivo = obtenerMotivoCierre(celda.dataset.fecha);
  }
  mostrarAviso(`No puedes reservar el ${formatearFecha(celda.dataset.fecha)}. ${motivo}.`);
});

tablaCalendario.addEventListener("mouseover", function (evento) {
  const celda = buscarDia(evento);
  if (celda && esReservable(celda) && !celda.classList.contains("seleccionado")) {
    celda.classList.add("resaltado");
  }
});

tablaCalendario.addEventListener("mouseout", function (evento) {
  const celda = buscarDia(evento);
  if (celda) {
    celda.classList.remove("resaltado");
  }
});

// 4) No se envía el formulario sin haber elegido un día
campoFecha.form.addEventListener("submit", function (evento) {
  if (fechaSeleccionada === "") {
    evento.preventDefault();
    mostrarAviso("Elige en el calendario un día de recogida.");
  }
});