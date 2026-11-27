# Registro de riesgos

Riesgos identificados en el apartado 9 de la [Fase 3](fase3-plan-ejecucion.pdf). Se revisan cada domingo y al cerrar cada hito. Si cambia la probabilidad o el impacto, o aparece un riesgo nuevo, se añade una fila en el historial de abajo, sin borrar las anteriores.

## Riesgos técnicos y de gestión
| ID | Riesgo | Prob. | Impacto | Medida preventiva | Actuación si ocurre | Estado |
|---|---|---|---|---|---|---|
| R-01 | Retraso en tareas del camino crítico (F.06, H.01) | Media | Alto | Regla de días de retraso (semáforo), máximo 2 tareas en curso, colchón en mayo | Recortar H.03 y reajustar fechas con la reserva de mayo | Vigilado |
| R-02 | Dificultades técnicas en el control de solapamientos (condiciones de carrera) | Media | Alto | Índices compuestos (D.02), transacciones con lockForUpdate, pruebas de carga | Aislar el servicio de reservas, simplificar el bloqueo por vehículo y priorizarlo antes del frontend | Vigilado |
| R-03 | Problemas de integración frontend-backend (CORS, tokens Sanctum, JSON) | Media | Medio | Cerrar la especificación de la API (B.03), probar endpoints aislados, configurar CORS desde el inicio | Revisar cabeceras y respuestas, ajustar config/cors.php y documentar el cambio | Vigilado |
| R-04 | Pérdida de código, documentación o datos de prueba | Baja | Alto | Commits frecuentes en ramas, push al acabar cada sesión, copia semanal en la nube | Restaurar el último commit estable de main y recuperar volcados .sql y documentos de OneDrive | Vigilado |
| R-05 | Fallos o cambios en servicios externos (Stripe, SendGrid, límites de planes gratuitos) | Media | Bajo | Encapsular integraciones en servicios independientes y relegarlas a H.03 | Desactivar la integración en .env y usar MAIL_MAILER=log o simulación interna | Vigilado |
| R-06 | Problemas de despliegue (versiones de PHP, variables .env, migraciones, límites del hosting) | Media | Alto | Documentar versiones (A.02), no subir .env, comprobar antes de J.01 que el proveedor admite PHP y MySQL, reservar abril–mayo | Revisar logs del PaaS, ajustar variables y migrar; si no hay hosting viable, entregar en local con evidencias | Vigilado |
| R-07 | Dependencias tecnológicas no resueltas (curva de aprendizaje de Laravel o paquetes) | Baja | Medio | Usar funcionalidades nativas y estables, fijar versiones en composer.lock | Consultar la documentación y sustituir el paquete conflictivo por código nativo | Vigilado |

## Riesgos laborales (PRL)
Resumidos en el apartado 9.2 de la Fase 3 (fatiga postural, fatiga visual, sobrecarga mental, riesgos eléctricos).

## Historial de revisiones
| Fecha | Riesgo | Cambio (prob., impacto, estado) | Motivo | Enlace |
|---|---|---|---|---|
| | | | | |
