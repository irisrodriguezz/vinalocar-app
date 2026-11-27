# Requisitos y criterios de aceptación

Fuente: apartado 8 y Anexo E del documento de la Fase 4A. Referencia: requisitos y condiciones de calidad de la Fase 2.

## Contador

> **Cumplidos 0 / 19 · Parciales 0 · Pendientes 19 · Requieren corrección 0**
>
> Última actualización: 28/11/2026

## Estados

| Estado | Significado |
|---|---|
| Pendiente | Aún no implementado o sin comprobar |
| Cumplido | Todas sus pruebas están «Superada» y la evidencia está archivada |
| Parcial | Implementado, pero con pruebas pendientes o criterios sin cumplir |
| Requiere corrección | La prueba falló; hay una incidencia abierta |

**Regla:** el estado solo se actualiza con evidencia, al cerrar una prueba, nunca por estimación. Si una prueba falla, el requisito pasa a «Requiere corrección» y solo vuelve a «Cumplido» tras repetir la prueba. Si un requisito cambia, se tramita como cambio ([cambios.md](cambios.md)). Recuento final en H7 (19/4/27) y H10: IND-01 exige 19 de 19 en «Cumplido», salvo cambio aprobado.

## Requisitos funcionales (Fase 2, apartado 4)

| ID | Requisito | Criterio de aceptación | Comprobación prevista (indicador · prueba · cuándo) | Evidencia | Estado |
|---|---|---|---|---|---|
| REQ-01 | Consulta de disponibilidad: catálogo filtrable por fechas, categoría, motorización y precio, solo con vehículos libres | Cada filtro, solo y combinado, devuelve únicamente vehículos libres en el intervalo; un vehículo reservado o en mantenimiento no aparece | IND-05 · PR-05 · F.03 (19/1/27) e I.04 | Salida de Postman con filtros y capturas del catálogo | Pendiente |
| REQ-02 | Gestión de flota: alta, consulta, modificación y baja lógica de vehículos | CRUD completo; la baja lógica oculta el vehículo del catálogo sin borrarlo de la BD; matrícula y bastidor duplicados se rechazan | IND-05, IND-09 · PR-05, PR-09 · F.02 (5/1/27) e I.02 | Colección de Postman y captura de la BD | Pendiente |
| REQ-03 | Gestión de reservas: crear con plazo y kilometraje, consultar activas e históricas y cancelar las pendientes | Reserva creada en estado Pendiente (201) y visible en «Mis reservas»; el cliente cancela una Pendiente; una Aprobada no se puede cancelar | IND-01, IND-04 · PR-01, PR-14 · F.05 (3/2/27) y H.02 | Respuesta 201 y captura de «Mis reservas» | Pendiente |
| REQ-04 | Validación estricta de formularios: NIF/CIF/NIE, teléfono, correo, fechas y rangos | 100 % de entradas inválidas rechazadas en cliente y servidor con mensaje claro; 100 % de las válidas aceptadas | IND-06 · PR-06 · F.08, G.08 e I.02 (8–29/3/27) | Informe de PHPUnit y capturas del formulario | Pendiente |
| REQ-05 | Prevención de solapamientos (lógica de negocio y transaccional) | Con 10 peticiones simultáneas sobre el mismo vehículo se acepta 1 y se rechazan 9; 0 solapamientos en BD tras 20 tandas | IND-02 · PR-02 · F.06 (8/2/27), I.03 y J.03 | Salida de k6 o Apache Bench y consulta SQL | Pendiente |
| REQ-06 | Persistencia de datos en BD relacional | Altas, modificaciones, bajas y reservas persisten tras reiniciar el servidor; migraciones y seeders reproducibles | IND-09 · PR-01, PR-09 · D.01–D.03 e I.02 | migrate:fresh --seed sin errores y captura de la BD | Pendiente |
| REQ-07 | Comunicación cliente-servidor mediante API REST con JSON | El frontend usa solo la API real; los endpoints cumplen api-rest.md (métodos, rutas y códigos) | IND-01 · PR-15 · H.01 (2–9/3/27) | Colección de Postman y pestaña Red del navegador | Pendiente |
| REQ-08 | Autenticación y permisos por rol (Cliente, Gestor y Administrador) | Sin token 401; rol incorrecto 403; rol correcto 200/201 en el 100 % de las combinaciones de permisos.md | IND-07 · PR-07 · E.02 (15/12/26), I.02 y J.03 | Resultados de Postman por ruta y rol | Pendiente |

## Requisitos no funcionales (Fase 2, apartado 4)

| ID | Requisito | Criterio de aceptación | Comprobación prevista (indicador · prueba · cuándo) | Evidencia | Estado |
|---|---|---|---|---|---|
| REQ-09 | Usabilidad y diseño responsive | 6 de 6 pantallas clave sin scroll horizontal ni solapamientos de 360 px a 1920×1080 en Chrome, Firefox y Edge; ≥ 80 % de tareas sin ayuda y ≥ 4/5 en la evaluación | IND-12, IND-14 · PR-12 y apartado 7 · I.04 (29/3–12/4/27) y Ronda 1 | Capturas por pantalla y navegador y fichas de usuarios | Pendiente |
| REQ-10 | Rendimiento: catálogo y simulador en menos de 2 s | El 95 % de las peticiones al catálogo y al simulador responde en menos de 2 s | IND-11 · PR-11 · I.03 y J.03 | Informe de k6 y capturas de tiempos | Pendiente |
| REQ-11 | Seguridad: contraseñas con hash, protección frente a inyección SQL y XSS | 0 contraseñas en texto plano; 0 secretos en el repositorio; solo Eloquent o consultas preparadas; el `<script>` se muestra como texto | IND-08 · PR-08 · E.01, antes de J.01 y J.03 | Tabla de usuarios, git ls-files y captura del XSS neutralizado | Pendiente |
| REQ-12 | Mantenibilidad: arquitectura MVC y código legible | Backend por capas (modelos, controladores, Form Requests y servicios); HTML, CSS y JS separados; comentarios en la lógica compleja (solapamientos y simulador) | IND-16 · PR-17 · antes de H7 | Lista de control rellenada y enlace a los archivos | Pendiente |

## Condiciones de calidad y alcance no cubiertas por los anteriores (Fase 2, apartados 3 y 12)

| ID | Requisito | Criterio de aceptación | Comprobación prevista (indicador · prueba · cuándo) | Evidencia | Estado |
|---|---|---|---|---|---|
| REQ-13 | Simulador dinámico de cuotas (12–48 meses, 10.000–30.000 km), sin recargar la página | Cuota idéntica a la calculada a mano en las 9 combinaciones; se actualiza sin recarga; se rechazan 11 y 49 meses y 9.999 y 30.001 km | IND-03 · PR-03 · F.04 (11/1/27), G.03 e I.01 | Hoja de cálculo de referencia, salida de PHPUnit y grabación corta | Pendiente |
| REQ-14 | Ciclo de vida de la reserva (Pendiente → Aprobada, Rechazada o Cancelada) | Las tres transiciones válidas se reflejan en «Mis reservas»; la Aprobada asigna matrícula; una transición no permitida devuelve 4xx | IND-04 · PR-04 · F.07 (16/2/27) y H.02 | Capturas de los cuatro estados | Pendiente |
| REQ-15 | Tratamiento controlado de errores | Mensaje comprensible en 400, 401, 403, 404 y error de servidor; 0 respuestas con trazas, rutas o SQL; APP_DEBUG=false en producción | IND-10 · PR-10 · F.08, antes de J.01 y J.03 | Respuestas de Postman y revisión del .env de producción | Pendiente |
| REQ-16 | Integridad y transaccionalidad (ACID) | Los fallos intermedios provocan rollback completo; las claves foráneas impiden borrados inconsistentes; 0 registros huérfanos | IND-09 · PR-09 · D.02 (7/12/26), F.06 e I.02 | Prueba con fallo forzado y consulta SQL | Pendiente |
| REQ-17 | Accesibilidad básica | Contraste ≥ 4,5:1; todos los campos con label; formulario de reserva completable con teclado; Lighthouse ≥ 90 | IND-13 · PR-13 · C.04 (7/12/26) e I.04 | Informe de Lighthouse y comprobador de contraste | Pendiente |
| REQ-18 | Pruebas de endpoints y de flujo completo | Colección de Postman con 200/201/400/401/403/404 verificados; recorrido por rol sin errores, del catálogo a «Mis reservas» | IND-01, IND-15 · PR-15, PR-16 · I.02 e I.04 | Exportación de la colección e informe de pruebas funcionales | Pendiente |
| REQ-19 | Entrega: aplicación desplegada y verificada, repositorio, memoria, tres manuales y vídeo | URL pública accesible; repositorio con README y docs/ al día; memoria y manuales en PDF; vídeo reproducible | IND-16 · lista de entrega de K.04 · J.03 y K.04 (H10, 31/5/27) | URL pública, enlaces al repositorio, a los PDF y al vídeo | Pendiente |
