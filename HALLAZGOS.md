# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: un cambio de motor a medias con estas tres líneas escritas vale más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Las filas que cambian y la rama
Cuántas filas cambian de valor en tu cambio de esquema, medido con una consulta, y en qué rama del
árbol de reversibilidad cae. Si tu migración no toca datos, dilo tal cual: también es una respuesta.

- Ninguna fila cambia de valor por el cambio de esquema aunque la columna `date` cambio de tipo Texto a tipo Date. Al no destruirse datos es reversible.

## 2. Lo que la batería de pruebas no podía ver
Una cosa que la batería de pruebas no podía ver. Si no encontraste ninguna, escribe qué buscaste y dónde.

- `isOverdueOn` deja de funcionar por el cambio de la columna `date` como objeto `Date` ya que `database/schema.ts` se sigue declarando `dueDate: string | null` y esto provoca que en las comparaciones de la forma `Date < '2026-12-01'` se compara contra `NaN` y da siempre `false`.

## 3. Mi duda
De qué dudaste, o qué no pudiste comprobar.

- Tengo duda de las condiciones en el comentario de `isOverdueOn` dice que una tarea «no hecha» es condición para estar vencida, pero el código no toma en cuenta `status` y no comprobé si existía en la rama de partida o se trajo en el cambio de dependencias.
