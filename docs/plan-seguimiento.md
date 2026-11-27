# Plan de seguimiento y control del proyecto (Fase 4A)

Resumen y punto de entrada del seguimiento. El documento completo entregado es [fase4a-seguimiento.pdf](fase4a-seguimiento.pdf).

## Dónde está cada cosa

| Apartado del documento | Qué define | Dónde vive |
|---|---|---|
| 1. Seguimiento del trabajo | Frecuencia, estados, contraste con el cronograma, «terminado» y retrasos | [seguimiento.md](seguimiento.md), tablero de GitHub Projects, plantilla de Pull Request |
| 2. Indicadores de calidad | 16 indicadores IND-01 a IND-16 | [indicadores.md](indicadores.md) |
| 3. Pruebas y comprobaciones | Tipos, registro, tratamiento de fallos, PR-01 a PR-17 | [registro-pruebas.md](registro-pruebas.md) |
| 4. Incidencias | Gravedad, estados, cierre | Issues con etiqueta `incidencia` (plantilla «Incidencia») |
| 5. Cambios | Valoración y decisión | Issues con etiqueta `cambio` (plantilla «Cambio») y [cambios.md](cambios.md) |
| 6. Tablero | Columnas, campos, tareas | GitHub Projects (enlace en el PDF, apartado 11) |
| 7. Usuarios | Participantes, tareas, ficha | [evaluacion-usuarios.md](evaluacion-usuarios.md) |
| 8. Requisitos | Matriz REQ-01 a REQ-19 | [requisitos.md](requisitos.md) |
| 9. Documentación | Almacenamiento, actualización y consulta | [README.md](README.md) (índice) |

## Identificadores cruzados

`REQ-xx` (requisito) ↔ `IND-xx` (indicador) ↔ `PR-xx` (prueba) ↔ `INC-nnn` (incidencia) ↔ `CAM-nnn` (cambio) ↔ tarea `A.01`…`K.04`.

## Reglas básicas

- Los registros históricos (pruebas, indicadores, seguimiento) **solo se añaden filas**; los errores se corrigen con una fila nueva.
- Ninguna Pull Request se fusiona si altera un endpoint, una tabla o una regla de negocio sin actualizar antes su archivo en `docs/`.
- En cada hito (H1–H10) se crea una etiqueta de Git.
- Evidencias pesadas (capturas, informes, exportaciones de Postman, fichas escaneadas) en OneDrive: `Vinalocar/evidencias/{pruebas,indicadores,incidencias,usuarios,capturas}/`, con nombre `AAAA-MM-DD_ID_descripción`.
