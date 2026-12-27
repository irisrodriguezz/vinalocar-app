// 1) Datos fijos y fecha actual
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
  "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth(); // 0 = enero y 11 = diciembre
const diaActual = fechaActual.getDate();
let fechaSeleccionada = "";

// 2) Elementos de la página que vamos a rellenar
const tituloMes = document.getElementById("tituloMes");
const diasCalendario = document.getElementById("diasCalendario");

// 3) Convierte (2027, 0, 7) en "2027-01-07"
function crearFechaTexto(anio, mes, dia) {
  const mesTexto = String(mes + 1).padStart(2, "0");
  const diaTexto = String(dia).padStart(2, "0");
  return `${anio}-${mesTexto}-${diaTexto}`;
}

// 4) Estados: clase de la guía de estilo, símbolo y texto
const ESTADOS = {
  disponible: { clase: "estado-disponible", simbolo: "✓", texto: "Disponible" },
  parcial: { clase: "estado-reservado", simbolo: "◐", texto: "Parcialmente ocupado" },
  completo: { clase: "estado-cancelada", simbolo: "✕", texto: "Completo" },
  noDisponible: { clase: "estado-mantenimiento", simbolo: "–", texto: "No disponible" }
};

// Devuelve las reservas de un día
function obtenerReservas(fechaTexto) {
  return reservas.filter(function (reserva) {
    return reserva.recurso === recurso.id && reserva.fecha === fechaTexto;
  });
}

// Devuelve por qué un día está cerrado, o "" si está abierto
function obtenerMotivoCierre(fechaTexto) {
  const hoyTexto = crearFechaTexto(anioActual, mesActual, diaActual);
  if (fechaTexto < hoyTexto) {
    return "Fecha ya pasada";
  }

  const diaCerrado = diasNoDisponibles.find(function (dia) {
    return dia.fecha === fechaTexto;
  });
  if (diaCerrado) {
    return diaCerrado.motivo;
  }

  const partes = fechaTexto.split("-"); // "2027-01-07" pasa a ["2027", "01", "07"]
  const diaSemana = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2])).getDay();
  if (diaSemana === 0 || diaSemana === 6) {
    return "Fin de semana: no hay entregas";
  }
  return "";
}

// Decide el estado de un día a partir de los datos
function calcularEstado(fechaTexto) {
  if (obtenerMotivoCierre(fechaTexto) !== "") {
    return "noDisponible";
  }
  const ocupadas = obtenerReservas(fechaTexto).length;
  if (ocupadas === 0) {
    return "disponible";
  }
  if (ocupadas < recurso.franjas.length) {
    return "parcial";
  }
  return "completo";
}

// Pone en la celda el color, el símbolo y el texto de su estado
function aplicarEstado(celda, nombreEstado) {
  const estado = ESTADOS[nombreEstado];
  celda.dataset.estado = nombreEstado;
  celda.classList.add(estado.clase);
  celda.title = estado.texto;

  const simbolo = document.createElement("span");
  simbolo.classList.add("simbolo");
  simbolo.textContent = estado.simbolo;
  celda.appendChild(simbolo);
}

// 5) Dibuja un mes completo
function pintarCalendario(anio, mes) {
  tituloMes.textContent = `${MESES[mes]} ${anio}`;
  diasCalendario.innerHTML = ""; // borra el mes anterior

  const huecos = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const ultimoDia = new Date(anio, mes + 1, 0).getDate();

  let fila = document.createElement("tr");

  // Celdas vacías antes del día 1
  for (let i = 0; i < huecos; i++) {
    fila.appendChild(document.createElement("td"));
  }

  // Días del mes
  for (let dia = 1; dia <= ultimoDia; dia++) {
    const celda = document.createElement("td");
    celda.textContent = dia;
    celda.dataset.fecha = crearFechaTexto(anio, mes, dia);
    if (dia === diaActual && mes === mesActual && anio === anioActual) {
      celda.classList.add("hoy");
    }
    aplicarEstado(celda, calcularEstado(celda.dataset.fecha));
    if (celda.dataset.fecha === fechaSeleccionada) {
      celda.classList.add("seleccionado");
    }
    fila.appendChild(celda);

    // Si la fila tiene 7 celdas, la guardamos y empezamos otra
    if (fila.children.length === 7) {
      diasCalendario.appendChild(fila);
      fila = document.createElement("tr");
    }
  }

  // Última fila, si se ha quedado a medias
  if (fila.children.length > 0) {
    diasCalendario.appendChild(fila);
  }
}

// 6) Navegación entre meses
const selectMes = document.getElementById("selectMes");
const selectAnio = document.getElementById("selectAnio");
const PRIMER_ANIO = anioActual - 1;
const ULTIMO_ANIO = anioActual + 5;

let mesVisible = mesActual;
let anioVisible = anioActual;

// Rellena los desplegables: new Option(texto, valor)
for (let i = 0; i < MESES.length; i++) {
  selectMes.appendChild(new Option(MESES[i], i));
}
for (let anio = PRIMER_ANIO; anio <= ULTIMO_ANIO; anio++) {
  selectAnio.appendChild(new Option(anio, anio));
}

// Cambia el mes visible y actualiza la tabla y los desplegables
function mostrarMes(anio, mes) {
  const fecha = new Date(anio, mes, 1); // el mes 12 pasa a enero del año siguiente
  if (fecha.getFullYear() < PRIMER_ANIO || fecha.getFullYear() > ULTIMO_ANIO) {
    return; // no salimos de los años del desplegable
  }
  anioVisible = fecha.getFullYear();
  mesVisible = fecha.getMonth();
  selectAnio.value = anioVisible;
  selectMes.value = mesVisible;
  pintarCalendario(anioVisible, mesVisible);
}

document.getElementById("mesAnterior").addEventListener("click", function () {
  mostrarMes(anioVisible, mesVisible - 1);
});
document.getElementById("mesSiguiente").addEventListener("click", function () {
  mostrarMes(anioVisible, mesVisible + 1);
});
selectMes.addEventListener("change", function () {
  mostrarMes(anioVisible, Number(selectMes.value));
});
selectAnio.addEventListener("change", function () {
  mostrarMes(Number(selectAnio.value), mesVisible);
});

// 7. Al cargar la página, se muestra el mes actual
mostrarMes(anioActual, mesActual);

