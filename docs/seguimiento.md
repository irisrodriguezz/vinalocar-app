# Seguimiento semanal del proyecto

Fuente: apartado 1 del documento de la Fase 4A. Complementa al tablero de GitHub Projects y al Gantt de la Fase 3.

## Cómo hago la revisión semanal (domingo, 30 min)

1. Abro el Gantt y listo las tareas que, según sus fechas, deberían estar terminadas o en curso esa semana.
2. Filtro el tablero por columna y las comparo con la columna «Hecho».
3. Calculo el **retraso en días** de cada tarea: fecha real de fin − fecha prevista de fin. La fecha real es la de cierre del Issue; si la tarea sigue abierta y ya pasó su fecha prevista, cuento hasta el día de la revisión. Con 0 días o menos, va en fecha.
4. Asigno el semáforo según la tarea con más retraso y anoto una fila abajo.
5. Repaso de 5 minutos: ¿están al día `indicadores.md`, `registro-pruebas.md`, `requisitos.md`, `cambios.md` y `riesgos.md`?

| Semáforo | Criterio | Consecuencia |
|---|---|---|
| 🟢 Verde | En fecha: 0 días de retraso | Sigo según lo previsto |
| 🟡 Amarillo | De 1 a 6 días de retraso | Lo anoto y lo vigilo la semana siguiente |
| 🔴 Rojo | 7 días o más de retraso (1 semana) | Etiqueta `desviación`, anoto la causa y decido si divido o simplifico la tarea. Si es del camino crítico: recortar H.03, usar la reserva de mayo y reajustar el Gantt (apartado 9 de la Fase 3). Si afecta a la fecha de un hito, lo registro como cambio |

Máximo **2 tareas en curso** a la vez; si hay más, pauso la menos prioritaria (prioridad: camino crítico).

## Registro semanal (solo se añaden filas)

Las filas hasta el 27/12/2026 se anotaron el 28/12/2026, a partir del Gantt y del tablero.

| Semana | Tareas previstas / cerradas | Trabajo realizado | Tareas con retraso | Días de retraso | Semáforo | Causa | Acción | Hito afectado |
|---|---|---|---|---|---|---|---|---|
| 12/11/2026 – 22/11/2026 | Previstas: A.01–A.04 y B.01 (fin 16/11/2026); en curso, B.02–B.04 (fin 24/11/2026). Cerradas: A.01–A.04 y B.01 | Sin entregas esta semana. Adelanto de tareas del proyecto y repaso del repositorio | Ninguna | 0 | 🟢 | — | Sigo según lo previsto | H1 cumplido |
| 23/11/2026 – 29/11/2026 | Previstas: B.02–B.04 (fin 24/11/2026); en curso, C.01–C.03 (fin 30/11/2026) y D.01 (fin 02/12/2026). Cerradas: B.02–B.04 y C.01–C.04 | Entregas F4A (plan de seguimiento y control del proyecto) y F4B (prototipo y guía de estilo). F4B adelanta C.04 | Ninguna | 0 | 🟢 | — | Sigo según lo previsto | Ninguno |
| 30/11/2026 – 06/12/2026 | Prevista: D.01 (fin 02/12/2026); en curso, D.02 (fin 07/12/2026) y E.01 (fin 10/12/2026). Cerradas: ninguna | Sin trabajo en el proyecto | D.01 | D.01: 4 | 🟡 | Semana de exámenes | Lo anoto y lo vigilo la semana siguiente | H3, en riesgo |
| 07/12/2026 – 13/12/2026 | Previstas: D.02 (fin 07/12/2026) y E.01 (fin 10/12/2026); en curso, F.01 (fin 14/12/2026) y E.02 (fin 15/12/2026). Cerradas: ninguna | Sin trabajo en el proyecto | D.01, D.02 y E.01 | D.01: 11; D.02: 6; E.01: 3 | 🔴 | Descanso después de los exámenes | Priorizo las entregas F5A y F5B y retomo después el backend | H3, en riesgo |
| 14/12/2026 – 20/12/2026 | Previstas: F.01 (fin 14/12/2026) y E.02 (fin 15/12/2026); en curso, F.02 (fin 05/01/2027). Cerradas: ninguna | Trabajo en F5A (maquetación con Bootstrap) y F5B (calendario de disponibilidad) | D.01, D.02, E.01, E.02 y F.01 | D.01: 18; D.02: 13; E.01: 10; F.01: 6; E.02: 5 | 🔴 | Exámenes y prioridad a las entregas F5A y F5B | Termino F5A y F5B y retomo después el backend | H3, en riesgo |
| 21/12/2026 – 27/12/2026 | Prevista en curso: F.02 (fin 05/01/2027). Cerradas: ninguna | Entregas F5A (maquetación con Bootstrap) y F5B (calendario de disponibilidad), ambas el 27/12/2026. Adelantan parte de G.01 y G.05. PR-18 a PR-28 superadas | D.01, D.02, E.01, E.02 y F.01 | D.01: 25; D.02: 20; E.01: 17; F.01: 13; E.02: 12 | 🔴 | Prioridad a las entregas F5A y F5B; backend sin empezar | Retomar el backend por D.01, reajustar el Gantt y registrar el cambio de fecha de H3 en `cambios.md` | H3, en riesgo |

## Registro por hito (H1–H10)

Los hitos H1–H10 no son las tareas del bloque H (H.01–H.03). La fecha real se rellena al alcanzar cada hito.

| Hito | Fecha prevista | Fecha real | Tareas y pruebas comprobadas | Observaciones |
|---|---|---|---|---|
| H1 · Repositorio y entornos listos | 16/11/2026 | En plazo (16/11/2026 o antes) | A.01–A.04 | Sin retraso |
| H2 · Diseño cerrado | 07/12/2026 | 29/11/2026 | B.01–B.04 y C.01–C.04 | Sin retraso |
| H3 · BD y autenticación operativas | 11/01/2027 | | | |
| H4 · Backend completo | 15/02/2027 | | | |
| H5 · Frontend completo | 08/03/2027 | | | |
| H6 · Integración y concurrencia verificadas | 05/04/2027 | | | |
| H7 · Pruebas superadas | 19/04/2027 | | | |
| H8 · Aplicación desplegada y verificada | 03/05/2027 | | | |
| H9 · Memoria terminada | 10/05/2027 | | | |
| H10 · Entrega final preparada | 31/05/2027 | | | |
