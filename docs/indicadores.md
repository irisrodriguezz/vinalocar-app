# Indicadores de calidad

Fuente: apartado 2 del documento de la Fase 4A. Cada indicador se enlaza con pruebas (`PR-xx`, [registro-pruebas.md](registro-pruebas.md)) y requisitos (`REQ-xx`, [requisitos.md](requisitos.md)).

## 1. Definición de los indicadores

| ID | Indicador y aspecto que controla | Cómo se comprobará | Resultado aceptable | Cuándo |
|---|---|---|---|---|
| IND-01 | Requisitos cumplidos. Grado de cumplimiento de los 19 REQ | Cuento en la matriz (Anexo E) los REQ en «Cumplido» con prueba superada | 19 de 19 en H7 y H10; antes, los que correspondan según el Gantt | Cada revisión semanal desde H4; cierre en H7 (19/4/27) |
| IND-02 | Ausencia de reservas solapadas. Prevención de overbooking | 10 peticiones simultáneas de reserva sobre el mismo vehículo y fechas, con k6 o Apache Bench, en 20 tandas (PR-02) | Por tanda: 1 aceptada y 9 rechazadas con mensaje de conflicto; 0 solapamientos en la BD | Fin de F.06 (8/2/27); I.03; J.03 |
| IND-03 | Exactitud del simulador. Cuota según plazo, kilometraje y tarifa | Comparo con una hoja de cálculo (fórmula de reglas-negocio.md) en 9 combinaciones: 12/24/48 meses × 10.000/20.000/30.000 km (PR-03) | Diferencia de 0,00 € en las 9; se rechazan 11 y 49 meses y 9.999 y 30.001 km | Fin de F.04 (11/1/27); I.01 |
| IND-04 | Ciclo de vida de la reserva. Estados y transiciones | Recorro Pendiente → Aprobada, Rechazada y Cancelada e intento cancelar una Aprobada como cliente (PR-04, PR-14) | Transiciones válidas visibles en «Mis reservas»; la no permitida da 4xx con mensaje claro | Fin de F.07 (16/2/27); H.02 |
| IND-05 | Disponibilidad real en el catálogo. Catálogo y CRUD de flota | Alta, edición y baja lógica de un vehículo; una reserva aprobada y otro vehículo en mantenimiento; filtro por esas fechas (PR-05) | Los cambios del CRUD aparecen en el catálogo; los vehículos reservados o en mantenimiento no aparecen | Fin de F.03 (19/1/27); H.02 |
| IND-06 | Validación de formularios. Rechazo de datos incorrectos en cliente y servidor | Lote de entradas inválidas (NIF/CIF, teléfono, correo, fecha pasada, fin anterior a inicio, km negativos) por formulario y por Postman (PR-06) | 100 % de inválidas rechazadas en ambos niveles, con mensaje claro; 100 % de válidas aceptadas | Fin de F.08 y G.08; I.02 |
| IND-07 | Control de acceso por roles. Cumplimiento de la matriz de permisos | Cada ruta protegida sin token, con rol incorrecto y con rol correcto (PR-07) | 401, 403 y 200/201 en el 100 % de las combinaciones de permisos.md | Fin de E.02 (15/12/26); I.02; J.03 |
| IND-08 | Protección de credenciales y entradas. Contraseñas, secretos e inyección | Reviso la tabla de usuarios; git ls-files busca .env; compruebo Eloquent o consultas preparadas; introduzco `<script>alert(1)</script>` en un campo (PR-08) | 0 contraseñas en claro; 0 secretos en el repositorio; el script se muestra como texto | Fin de E.01 (10/12/26); antes de J.01; J.03 |
| IND-09 | Integridad de datos. Claves, unicidad y rollback | Matrícula duplicada; borrado físico de un vehículo con reservas; fallo forzado a mitad de una confirmación (PR-09) | Duplicado y borrado rechazados; rollback completo y 0 registros huérfanos | Fin de D.02 (7/12/26) y F.06; I.02 |
| IND-10 | Tratamiento de errores. Mensajes controlados, sin información interna | Provoco 400, 401, 403, 404 y un error de servidor; compruebo APP_DEBUG=false en producción (PR-10) | Mensaje comprensible en cada caso; 0 respuestas con trazas, rutas o SQL | Fin de F.08; antes de J.01; J.03 |
| IND-11 | Tiempo de respuesta. Rendimiento de catálogo y simulador | 20 peticiones al catálogo con filtros y 20 al simulador, con k6 y DevTools, en local y en producción (PR-11) | El 95 % responde en menos de 2 s | I.03; J.03 |
| IND-12 | Adaptación a móviles. Diseño responsive | 6 pantallas clave a 360 px y a 1920×1080 en Chrome, Firefox y Edge (PR-12) | 6 de 6 sin scroll horizontal ni elementos superpuestos y con todos los controles accesibles | Al terminar cada pantalla de G; I.04 (29/3–12/4/27) |
| IND-13 | Accesibilidad básica. Contraste, etiquetas y teclado | Comprobador WCAG en la paleta; revisión de label en cada campo; formulario de reserva solo con teclado; Lighthouse (PR-13) | Contraste ≥ 4,5:1; 100 % de campos con etiqueta; formulario completable con teclado; Lighthouse ≥ 90 | C.04 (7/12/26); I.04 |
| IND-14 | Usabilidad percibida. Comprensión y facilidad de uso | Evaluación con usuarios (apartado 7) con la ficha del Anexo C | ≥ 80 % de tareas completadas sin ayuda; valoración media ≥ 4/5 en navegación y claridad | Tras H.02 y antes de I.05 (6–13/4/27) |
| IND-15 | Ausencia de errores críticos conocidos. Incidencias graves abiertas | Filtro de Issues: «incidencia» + gravedad Crítica o Alta + abierta | 0 abiertas al cerrar cada hito desde H4 y en la entrega | Cada hito (H4–H10) |
| IND-16 | Cumplimiento de hitos y plazos. Ajuste a la planificación | Comparo la fecha real de cada hito y de cada tarea con la del Gantt y anoto los días de retraso | Retraso de cada hito ≤ 7 días; H10 el 31/5/27 sin retraso; ninguna tarea en rojo (7 días o más) sin medida aplicada | Cada hito y revisión semanal |

## 2. Registro de mediciones

Cada vez que mido un indicador **añado una fila** (no se reescriben las anteriores; si me equivoco, añado una fila de corrección).
Si el resultado no es aceptable abro una incidencia (`incidencia`) y repito la medición tras corregir; el indicador solo pasa a «Sí» cuando la nueva medición lo confirma.

| ID | Fecha | Valor obtenido | ¿Aceptable? (Sí / No / Parcial) | Evidencia (enlace a captura, informe o Issue) | Acción si no es aceptable |
|---|---|---|---|---|---|
| IND-xx | | | | | |
