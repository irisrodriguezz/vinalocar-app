# Registro de pruebas y comprobaciones

Fuente: apartado 3 y Anexo D del documento de la Fase 4A (PR-01 a PR-17) y apartado 3 de la Fase 5B (PR-18 a PR-28).

**Estado actual:** las pruebas PR-18 a PR-28 corresponden al calendario de disponibilidad (Fase 5B), que ya está implementado. Las PR-01 a PR-17 siguen como **Pendiente** porque sus funcionalidades aún no lo están.

## Reglas de uso

- Cada ejecución **añade una fila nueva** en el «Historial de ejecuciones» (sin borrar las anteriores) con su evidencia enlazada (captura, salida de PHPUnit/k6 o exportación de Postman en OneDrive).
- Si una prueba falla: estado **Fallida** → abrir incidencia con el ID de la prueba → corregir en una rama `fix/…` → repetir la prueba con los mismos pasos (fila nueva) + regresión → solo si queda **Superada** se cierra la incidencia.
- El resultado se refleja después en [indicadores.md](indicadores.md) y en [requisitos.md](requisitos.md).
- Antes de cada hito: ninguna prueba del hito puede estar Fallida sin incidencia; una prueba Pendiente que debería estar ejecutada se trata como desviación.
- PR-14 a PR-17 son un primer borrador de procedimiento; se detallarán al acercarse la tarea que las ejecuta.

## 1. Catálogo de pruebas y estado actual

### 1.1. Pruebas generales del proyecto

| ID prueba | Funcionalidad / requisito | Procedimiento | Resultado esperado | Resultado obtenido | Estado | Fecha | Evidencia / incidencia |
|---|---|---|---|---|---|---|---|
| PR-01 | Creación correcta de una reserva (REQ-03) | Como Cliente elijo un vehículo libre, indico fechas futuras, 24 meses y 20.000 km, envío la solicitud y abro «Mis reservas» | Respuesta 201; reserva en estado Pendiente con cuota y número de solicitud | — | Pendiente |  |  |
| PR-02 | Rechazo de reservas solapadas (concurrencia) (REQ-05) | Con una reserva Aprobada en el vehículo V1, lanzo 10 peticiones simultáneas con fechas que se cruzan; repito en 20 tandas | Todas rechazadas con mensaje de conflicto; 0 solapamientos en la BD para V1 | — | Pendiente |  |  |
| PR-03 | Exactitud del simulador de cuotas (9 combinaciones y 4 valores fuera de rango) (REQ-13) | Comparo con una hoja de cálculo (fórmula de reglas-negocio.md) en 9 combinaciones: 12/24/48 meses × 10.000/20.000/30.000 km (PR-03) | Diferencia de 0,00 € en las 9; se rechazan 11 y 49 meses y 9.999 y 30.001 km | — | Pendiente |  |  |
| PR-04 | Cambio de estado de una reserva por el gestor (REQ-14) | Con dos reservas Pendientes, el Gestor aprueba una (asigna matrícula) y rechaza la otra; el Cliente intenta cancelar la Aprobada | Una Aprobada con matrícula y otra Rechazada; cancelar la Aprobada da 4xx; estados visibles en «Mis reservas» | — | Pendiente |  |  |
| PR-05 | Catálogo, filtros y reflejo del CRUD de flota (REQ-01, REQ-02) | Alta, edición y baja lógica de un vehículo; una reserva aprobada y otro vehículo en mantenimiento; filtro por esas fechas (PR-05) | Los cambios del CRUD aparecen en el catálogo; los vehículos reservados o en mantenimiento no aparecen | — | Pendiente |  |  |
| PR-06 | Validación de formularios en cliente y servidor (REQ-04) | Lote de entradas inválidas (NIF/CIF, teléfono, correo, fecha pasada, fin anterior a inicio, km negativos) por formulario y por Postman (PR-06) | 100 % de inválidas rechazadas en ambos niveles, con mensaje claro; 100 % de válidas aceptadas | — | Pendiente |  |  |
| PR-07 | Control de acceso por roles (401 / 403 / 200) (REQ-08) | Llamo a una ruta de administración sin token, con token de Cliente y con token de Administrador | 401, 403 y 200 respectivamente | — | Pendiente |  |  |
| PR-08 | Seguridad: hash de contraseñas, secretos fuera del repositorio y XSS (REQ-11) | Reviso la tabla de usuarios; git ls-files busca .env; compruebo Eloquent o consultas preparadas; introduzco `<script>alert(1)</script>` en un campo (PR-08) | 0 contraseñas en claro; 0 secretos en el repositorio; el script se muestra como texto | — | Pendiente |  |  |
| PR-09 | Integridad referencial, unicidad y rollback (REQ-02, REQ-06, REQ-16) | Matrícula duplicada; borrado físico de un vehículo con reservas; fallo forzado a mitad de una confirmación (PR-09) | Duplicado y borrado rechazados; rollback completo y 0 registros huérfanos | — | Pendiente |  |  |
| PR-10 | Tratamiento controlado de errores (REQ-15) | Provoco 400, 401, 403, 404 y un error de servidor; compruebo APP_DEBUG=false en producción (PR-10) | Mensaje comprensible en cada caso; 0 respuestas con trazas, rutas o SQL | — | Pendiente |  |  |
| PR-11 | Tiempos de respuesta (< 2 s) (REQ-10) | 20 peticiones al catálogo con filtros y 20 al simulador, con k6 y DevTools, en local y en producción (PR-11) | El 95 % responde en menos de 2 s | — | Pendiente |  |  |
| PR-12 | Diseño responsive (360 px a 1920×1080, 3 navegadores) (REQ-09) | 6 pantallas clave a 360 px y a 1920×1080 en Chrome, Firefox y Edge (PR-12) | 6 de 6 sin scroll horizontal ni elementos superpuestos y con todos los controles accesibles | — | Pendiente |  |  |
| PR-13 | Accesibilidad básica (contraste, etiquetas, teclado, Lighthouse) (REQ-17) | Comprobador WCAG en la paleta; revisión de label en cada campo; formulario de reserva solo con teclado; Lighthouse (PR-13) | Contraste ≥ 4,5:1; 100 % de campos con etiqueta; formulario completable con teclado; Lighthouse ≥ 90 | — | Pendiente |  |  |
| PR-14 | Cancelación por el cliente de una reserva Pendiente (y rechazo si está Aprobada) (REQ-03) | 1. Como Cliente, crear una reserva Pendiente y cancelarla desde «Mis reservas». 2. Con una reserva Aprobada por el Gestor, intentar cancelarla como Cliente. | La Pendiente pasa a Cancelada y se refleja en «Mis reservas»; la Aprobada no se puede cancelar (4xx con mensaje claro). | — | Pendiente |  |  |
| PR-15 | Colección de Postman completa de la API (200/201/400/401/403/404) (REQ-07, REQ-18) | Ejecutar la colección de Postman con todos los endpoints de api-rest.md en I.02: casos válidos e inválidos, sin token y con rol incorrecto. | Cada endpoint devuelve los códigos documentados (200/201/400/401/403/404); colección exportada y guardada como evidencia. | — | Pendiente |  |  |
| PR-16 | Recorrido funcional completo por rol, del catálogo a «Mis reservas» (REQ-18) | Recorrer en el navegador cada rol (Cliente, Gestor y Administrador) con un guion de pasos, del catálogo a «Mis reservas». | Recorrido completo por rol sin errores; evidencia por rol. | — | Pendiente |  |  |
| PR-17 | Revisión de arquitectura y calidad del código con lista de control (REQ-12) | Revisar con lista de control: capas (modelos, controladores, Form Requests, servicios), HTML/CSS/JS separados y comentarios en solapamientos y simulador. | Lista de control completa sin incumplimientos; enlace a los archivos revisados. | — | Pendiente |  |  |

### 1.2. F5B - DWEC: Calendario de disponibilidad de reservas

| ID prueba | Funcionalidad / requisito | Procedimiento | Resultado esperado | Resultado obtenido | Estado | Fecha | Evidencia / incidencia |
|---|---|---|---|---|---|---|---|
| PR-18 | Febrero bisiesto (REQ-01 · G.05) | Elegir febrero y 2028 en los desplegables | 29 días; el día 1 cae en martes | Se muestran 29 días y el 1 cae en martes | Superada | 27/12/2026 |  |
| PR-19 | Febrero no bisiesto (REQ-01 · G.05) | Elegir febrero y 2027 en los desplegables | 28 días en 4 filas; el día 1 cae en lunes | Se muestran 28 días en 4 filas y el 1 cae en lunes | Superada | 27/12/2026 |  |
| PR-20 | Mes que empieza en domingo (REQ-01 · G.05) | Elegir agosto y 2027 | El día 1 aparece en la columna D, con 6 huecos delante; 31 días | El día 1 aparece en domingo, con 6 huecos delante; se muestran 31 días | Superada | 27/12/2026 |  |
| PR-21 | Mes que empieza en lunes (REQ-01 · G.05) | Elegir marzo y 2027 | El día 1 aparece en la columna L, sin huecos delante; 31 días | El día 1 aparece en lunes, sin huecos delante; se muestran 31 días | Superada | 27/12/2026 |  |
| PR-22 | Paso de diciembre a enero (REQ-01 · G.05) | En diciembre de 2026, pulsar la flecha derecha y después la izquierda | Pasa a enero de 2027 y vuelve a diciembre de 2026; los desplegables se actualizan | Pasa a enero de 2027 y vuelve a diciembre de 2026; los desplegables se actualizan | Superada | 27/12/2026 |  |
| PR-23 | Clic en un día completo (REQ-01, REQ-04 · G.05) | Seleccionar el 7 de enero de 2027 y después pulsar el 14 | El 14 no se selecciona, el 7 sigue seleccionado y aparece un aviso: completo | El 14 no se selecciona, el 7 sigue seleccionado y aparece el aviso de día completo | Superada | 27/12/2026 |  |
| PR-24 | Clic en un festivo (REQ-01, REQ-04 · G.05) | Pulsar el 6 de enero de 2027 | No se selecciona; aparece un aviso: festivo, Reyes | No se selecciona y aparece el aviso «Festivo: Reyes» | Superada | 27/12/2026 |  |
| PR-25 | Clic en un día pasado (REQ-04 · G.05) | Pulsar el 10 de diciembre de 2026 | No se selecciona; aparece un aviso: fecha ya pasada | No se selecciona y aparece el aviso «Fecha ya pasada» | Superada | 27/12/2026 |  |
| PR-26 | Cambio de selección (REQ-01 · G.05) | Pulsar el 7 y después el 20 de enero de 2027, con la consola abierta | Solo queda seleccionado el 20; el campo cambia al 20/01/2027; se muestran 2 franjas libres; la consola muestra los dos mensajes | Solo queda seleccionado el 20; el campo muestra 20/01/2027; salen 2 franjas libres (09:00-10:00 y 11:00-12:00); la consola muestra los dos mensajes, sin errores | Superada | 27/12/2026 |  |
| PR-27 | Resaltado al pasar el ratón (REQ-01 · G.05) | Con el 20 de enero seleccionado, pasar el ratón por el 21, el 20, el 14 y el 9 | Solo se resalta el 21; el 20 conserva su color de selección; el 14 y el 9 no cambian | Solo se resalta el 21; el 20 conserva su color de selección; el 14 y el 9 no cambian | Superada | 27/12/2026 |  |
| PR-28 | Apertura sin servidor (REQ-15 · G.05) | Descomprimir el ZIP en otra carpeta, abrir reserva.html con doble clic y revisar la consola | El calendario funciona y la consola no muestra errores | El calendario funciona al abrir reserva.html con doble clic desde la carpeta descomprimida y la consola no muestra errores | Superada | 27/12/2026 |  |

## 2. Historial de ejecuciones (solo se añaden filas)

| ID prueba | Fecha | Entorno | Resultado obtenido | Estado (Superada / Fallida) | Evidencia | Incidencia |
|---|---|---|---|---|---|---|
| PR-18 | 27/12/2026 | Local, Chrome | Se muestran 29 días y el 1 cae en martes | Superada |  | |
| PR-19 | 27/12/2026 | Local, Chrome | Se muestran 28 días en 4 filas y el 1 cae en lunes | Superada |  | |
| PR-20 | 27/12/2026 | Local, Chrome | El día 1 aparece en domingo, con 6 huecos delante; se muestran 31 días | Superada |  | |
| PR-21 | 27/12/2026 | Local, Chrome | El día 1 aparece en lunes, sin huecos delante; se muestran 31 días | Superada |  | |
| PR-22 | 27/12/2026 | Local, Chrome | Pasa a enero de 2027 y vuelve a diciembre de 2026; los desplegables se actualizan | Superada |  | |
| PR-23 | 27/12/2026 | Local, Chrome | El 14 no se selecciona, el 7 sigue seleccionado y aparece el aviso de día completo | Superada |  | |
| PR-24 | 27/12/2026 | Local, Chrome | No se selecciona y aparece el aviso «Festivo: Reyes» | Superada |  | |
| PR-25 | 27/12/2026 | Local, Chrome | No se selecciona y aparece el aviso «Fecha ya pasada» | Superada |  | |
| PR-26 | 27/12/2026 | Local, Chrome | Solo queda seleccionado el 20; el campo muestra 20/01/2027; salen 2 franjas libres (09:00-10:00 y 11:00-12:00); la consola muestra los dos mensajes, sin errores | Superada |  | |
| PR-27 | 27/12/2026 | Local, Chrome | Solo se resalta el 21; el 20 conserva su color de selección; el 14 y el 9 no cambian | Superada |  | |
| PR-28 | 27/12/2026 | Local, Chrome | El calendario funciona al abrir reserva.html con doble clic desde la carpeta descomprimida y la consola no muestra errores | Superada |  | |
