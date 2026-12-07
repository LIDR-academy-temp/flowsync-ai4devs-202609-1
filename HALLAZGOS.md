# Hallazgos

Las tres líneas de la Parte C del ejercicio,  con las cifras que dio pantalla correr `make test-e2e` y `make test-unit`.

## 1. Cuántos casos nuevos fallaron y cuántos de los que ya había siguieron en verde
- De lod 13 casos nuevos 6 fallaron y 7 pasaron (funcional: 4 rojos y 3 verdes; unitario: 2 rojos y 4 verdes) y los 40 que ya había todos siguieron en verde.

## 2. Cuál de los casos nuevos PASÓ y por qué creo que pasó
- Pasaron los tres funcionales que esperaban «no vencida»  y en los unitarios, los cuatro que no mezclan `Date` con `done`. Los que fallaron esperan todos «vencida» (`isOverdue: true`) comparando un objeto `Date` leído de la base contra un texto y por tanto devuelven siempre `false` y además `isOverdueOn` no toma en cuenta `status` de modo que una tarea `done` con fecha pasada sale vencida.

## 3. De qué dudé, o qué no pude comprobar
- No pude comprobar que el driver de `pg` entrega un `Date` para la columna `date`. Lo asumí de los casos unitarios con `Date` fallan.
