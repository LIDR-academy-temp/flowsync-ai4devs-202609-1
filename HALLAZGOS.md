# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: un cambio de motor a medias con estas tres líneas escritas vale más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Las filas que cambian y la rama

Cuántas filas cambian de valor en tu cambio de esquema, medido con una consulta, y en qué rama del
árbol de reversibilidad cae. Si tu migración no toca datos, dilo tal cual: también es una respuesta.

- Ninguna: no hay cambio de esquema ni migración, solo tests nuevos (`tests/functional/tasks/overdue.spec.ts` y `tests/unit/task_is_overdue_on.spec.ts`), así que cambian 0 filas y no cae en ninguna rama del árbol de reversibilidad; tampoco pude contar filas con `due_date` en la base real porque el MCP `dbhub` no conectaba en la sesión.

## 2. Lo que la batería de pruebas no podía ver

Una cosa que la batería de pruebas no podía ver. Si no encontraste ninguna, escribe qué buscaste y dónde.

- Que `GET /api/v1/tasks/:id` devuelve `dueDate` como instante (`2026-08-19T00:00:00.000Z`) y nunca marca nada como vencido: `trash.spec.ts` solo comparaba la fecha consigo misma y la respuesta de `PUT /:id/due-date` usa el texto recién asignado sin releer la base, así que solo lo destapó consultar la tarea leída de Postgres (6 rojos en `make test-e2e`, 41 verdes).

## 3. Tu duda

De qué dudaste, o qué no pudiste comprobar.

- No pude comprobar cómo se comporta la regla con la fecha como `Date` fuera de UTC: el proceso de los tests corre en UTC (la fecha sale `T00:00:00.000Z`), y con un huso como el de Madrid ese `Date` de medianoche local podría pasar a texto como el día anterior.
