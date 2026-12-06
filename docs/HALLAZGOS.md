# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: un cambio de motor a medias con estas tres líneas escritas vale más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Las filas que cambian y la rama

Cuántas filas cambian de valor en tu cambio de esquema, medido con una consulta, y en qué rama del
árbol de reversibilidad cae. Si tu migración no toca datos, dilo tal cual: también es una respuesta.

- 0 filas cambian de valor: lo único que cambia el esquema respecto a `s12/start` es que `comments` gana `updated_at` (migración de tabla nueva, sin `UPDATE`), medido con `select count(*)`: 6 filas en `comments` y 0 tareas con un `status` fuera de los tres del dominio; no hay cambio de motor (`config/database.ts` sigue en `pg`/PostgreSQL 17), así que cae en la rama **reversible** por no tocar datos existentes.

## 2. Lo que la batería de pruebas no podía ver

Una cosa que la batería de pruebas no podía ver. Si no encontraste ninguna, escribe qué buscaste y dónde.

- La batería no veía la deriva del tipo de `due_date`: `tsc --noEmit` pasa limpio (exit 0) porque `schema.ts` declara `dueDate: string | null` mientras el driver entrega un `Date` en runtime, y esa mentira del tipo solo asomó contra la API viva: la tarea 3 (pendiente, vence 2026-11-17) con `today=2026-12-06` devolvió `isOverdue:false` y `dueDate` como instante ISO.

## 3. Tu duda

De qué dudaste, o qué no pudiste comprobar.

- Dudo de si el servidor de :3333 corre código anterior al fix `eb45b90` (su respuesta es la del transformer viejo, así que lo supongo), y no pude comprobarlo: no puedo ver ni reiniciar su proceso, y `node ace serve`/`node ace test` no arrancan aquí por falta de `@swc/core-win32-x64-msvc`, de modo que los tests de `overdue` y `is_overdue_on` no los ejecuté.