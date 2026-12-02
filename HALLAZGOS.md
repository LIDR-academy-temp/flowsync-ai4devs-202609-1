# Hallazgos — Módulo 11

1. De los 7 tests funcionales nuevos, fallaron 3 y pasaron 4. Los 40 tests anteriores siguieron en verde. De los 6 unitarios nuevos, fallaron 2 y pasaron 4. Resultado final: 48 tests en verde y 5 en rojo, de un total de 53.

2. Pasaron los funcionales de fecha igual, fecha futura, tarea sin fecha y tarea hecha con fecha pasada. Todos esperan `isOverdue: false`, mientras que los tres que fallan esperan inicialmente `true`. Creo que un problema con los tipos de fecha en el recorrido real puede estar provocando un falso negativo y ocultando el defecto de la regla respecto al estado `done`, que sí detecta el test unitario.

3. Dudé sobre qué fecha debía variar de tipo en el sexto caso unitario. Opté por el día de referencia como texto y como `DateTime`, aunque la firma actual solo admite `string`. No he comprobado el tipo real de `dueDate` al recuperarlo de PostgreSQL ni he podido verificar las aserciones posteriores al cambio de estado y al aplazamiento, porque ambos tests fallan antes de alcanzarlas.
