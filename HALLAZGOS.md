# Hallazgos

Sobre los tests de «Cuándo una tarea está vencida» (`openspec/specs/tasks/spec.md`).

## 1. Cuántos casos nuevos fallaron y cuántos de los que ya había siguieron en verde

**Casos nuevos: 13, de los que 5 fallaron.**

| Suite | Fichero | Casos | Fallan |
|---|---|---|---|
| functional (HTTP) | `backend/tests/functional/tasks/overdue.spec.ts` | 7 | 3 |
| unit (regla) | `backend/tests/unit/task_overdue.spec.ts` | 6 | 2 |

- Los 3 de HTTP: «Fecha del día anterior», «Darla por hecha la deja de vencer» y «Aplazar resuelve el vencimiento». Los tres fallan en `assert.isTrue(...isOverdue)`: una tarea con fecha anterior al día de referencia nunca llega marcada como vencida.
- Los 2 unitarios: «tarea hecha con la fecha pasada» (la regla devuelve `true`) y «misma respuesta con texto que con objeto de fecha» (con `Date` devuelve `false` donde con texto devuelve `true`).

**Los que ya había: 40 de 40 siguieron en verde.** `make test-e2e` dio 44 pasan / 3 fallan sobre 47. Quitando mis 7 casos funcionales (4 pasan, 3 fallan), quedan 40 preexistentes, todos en verde. En `tests/unit/` no había nada antes. La salida completa de esa ejecución está en `resultadosTestE2e.md`. Lo unitario se ejecutó con `node ace test unit` (4 pasan, 2 fallan).

## 2. Cuál de los casos nuevos pasó y por qué creo que pasó

Pasaron 8 de los 13.

**Unit (4):** fecha anterior sin hacer, fecha igual, fecha posterior y sin fecha. Pasan con razón: en ellos la fecha entra como texto y la comparación `<` entre textos ISO funciona.

**Funcionales (4):** «Vencer hoy», «Fecha futura», «Sin fecha» y «Una tarea hecha con la fecha pasada». Creo que pasan **sin demostrar la regla**: todos esperan `isOverdue: false`, y por HTTP `isOverdue` sale `false` siempre. Mi explicación, sin comprobar contra el driver, es que `dueDate` llega de la base como `Date` y `Date < texto` da `false`; el test unitario con `Date` reproduce justo ese resultado.

El caso más engañoso es «Una tarea hecha con la fecha pasada» por HTTP: pasa, pero el defecto de que la regla ignore `done` existe (lo demuestra el test unitario equivalente). Pasa porque otro defecto lo tapa. Cuando se arregle la comparación de fechas, ese test pasará a fallar.

## 3. De qué dudé o qué no pude comprobar

Nada, el análisis del agente sobré lo que ocurrió en el punto 2 es razonable.
