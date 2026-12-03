# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: unos tests a medias con estas tres líneas escritas valen más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Los que fallaron y los que siguieron en verde

Cuántos de los casos nuevos fallaron y cuántos de los que ya había siguieron en verde, con la cifra
de la pantalla.

- `make test-e2e` dijo 42 passed y 5 failed (47): los 5 fallos son de `overdue.spec.ts` y los 40 que ya había siguieron en verde; la suite unitaria, en otra ejecución, dijo 4 passed y 2 failed (6).

## 2. Cuál pasó, y por qué

Cuál de los casos nuevos pasó, si alguno pasó, y por qué.

- Pasaron «sin fecha no se vence nunca» y «aplazar la fecha en esa misma respuesta», y en unitario los cuatro de texto (anterior, igual, posterior y sin fecha): o no hay fecha que PostgreSQL devuelva como `Date`, o `isOverdue` se lee en el `PUT` con el día todavía en texto; los que fallan releen la fila con `GET` o comparan un `Date`.

## 3. Tu duda

De qué dudaste, o qué no pudiste comprobar.

- No vi el `isOverdue` del `GET` de una tarea hecha con fecha pasada, porque ese test se corta en `dueDate` (`2026-08-19T00:00:00.000Z` frente a `2026-08-19`); el unitario con string sí llegó y `isOverdueOn` devolvió true aunque el estado era `done`.
