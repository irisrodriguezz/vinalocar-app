// 1) El recurso y sus turnos de entrega de cada día
const recurso = {
  id: "polo",
  nombre: "Volkswagen Polo",
  franjas: ["09:00-10:00", "11:00-12:00", "13:00-14:00", "16:00-17:00"]
};

// 2) Reservas ya hechas de ese recurso
const reservas = [
  // Diciembre de 2026: un día parcial
  { recurso: "polo", fecha: "2026-12-30", franja: "11:00-12:00", usuario: "mgarcia" },

  // Enero de 2027: el 12 parcial, el 14 completo y el 20 parcial
  { recurso: "polo", fecha: "2027-01-12", franja: "09:00-10:00", usuario: "mgarcia" },
  { recurso: "polo", fecha: "2027-01-14", franja: "09:00-10:00", usuario: "lperez" },
  { recurso: "polo", fecha: "2027-01-14", franja: "11:00-12:00", usuario: "asanchis" },
  { recurso: "polo", fecha: "2027-01-14", franja: "13:00-14:00", usuario: "jmartinez" },
  { recurso: "polo", fecha: "2027-01-14", franja: "16:00-17:00", usuario: "cnavarro" },
  { recurso: "polo", fecha: "2027-01-20", franja: "13:00-14:00", usuario: "lperez" },
  { recurso: "polo", fecha: "2027-01-20", franja: "16:00-17:00", usuario: "mgarcia" },

  // Febrero de 2027: el 10 completo y el 16 parcial
  { recurso: "polo", fecha: "2027-02-10", franja: "09:00-10:00", usuario: "asanchis" },
  { recurso: "polo", fecha: "2027-02-10", franja: "11:00-12:00", usuario: "cnavarro" },
  { recurso: "polo", fecha: "2027-02-10", franja: "13:00-14:00", usuario: "mgarcia" },
  { recurso: "polo", fecha: "2027-02-10", franja: "16:00-17:00", usuario: "jmartinez" },
  { recurso: "polo", fecha: "2027-02-16", franja: "09:00-10:00", usuario: "lperez" },

  // Marzo de 2027: el 9 parcial y el 18 completo
  { recurso: "polo", fecha: "2027-03-09", franja: "16:00-17:00", usuario: "cnavarro" },
  { recurso: "polo", fecha: "2027-03-18", franja: "09:00-10:00", usuario: "mgarcia" },
  { recurso: "polo", fecha: "2027-03-18", franja: "11:00-12:00", usuario: "lperez" },
  { recurso: "polo", fecha: "2027-03-18", franja: "13:00-14:00", usuario: "asanchis" },
  { recurso: "polo", fecha: "2027-03-18", franja: "16:00-17:00", usuario: "jmartinez" }
];

// 3) Días sin entregas. Los fines de semana no se apuntan: se calculan con getDay()
const diasNoDisponibles = [
  { fecha: "2027-01-01", motivo: "Festivo: Año Nuevo" },
  { fecha: "2027-01-06", motivo: "Festivo: Reyes" },
  { fecha: "2027-02-22", motivo: "Cerrado por inventario" },
  { fecha: "2027-03-26", motivo: "Festivo: Viernes Santo" }
];

