## Prompt 1

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (CLI en VS Code), modo plan

```
Vamos a planificar una batería de tests para el requirement "«Cuándo una tarea está vencida"» de openspec/specs/tasks/spec.md. No elijas otro. Sus Scenarios son el enunciado, así que no tienes que inventarte los casos: están escritos. No arregles la implementación. Céntrate en escribir un archivo de tests funcionales entrando por HTTP, uno por escenario, con las siguientes restricciones: 
1. No toques ni una línea fuera de backend/tests/. Ni el modelo, ni el transformer, ni el controlador. 
2. Los tests comprueban lo que sale en la respuesta, no lo que devuelve un método interno. El campo se llama isOverdue y viaja en el cuerpo.
3. El día de referencia se le pasa a la petición. Nada de la fecha de hoy ni de ningún reloj.
4. Sigue la forma de aislamiento que ya usan los tests de backend/tests/functional/, sin inventar otra
5. No des por hecho ningún identificador: usa el que te devuelva la creación.
```

**Qué salió:** un plan con un test por cada uno de los 7 scenarios. Rechacé la salida del modo plan, así que no se escribió nada en esa vuelta.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (CLI en VS Code), skill `/opsx:apply`

```
/opsx:apply create the tests as per the plan
```

**Qué salió:** creó `backend/tests/functional/tasks/overdue.spec.ts` con los 7 tests: 5 pasan y 2 fallan, por bugs reales de la implementación, que no tocó. Lint, Prettier y typecheck limpios.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (CLI en VS Code)

```


La regla vive en isOverdueOn, en backend/app/models/task.ts. Crea backend/tests/unit/, que hoy no existe, y escribe ahí sus bordes, sin servidor y sin base de datos:

Fecha anterior al día de referencia, y la tarea sin hacer.

Fecha exactamente igual al día de referencia.

Fecha posterior.

Sin fecha.

Tarea ya hecha, con la fecha pasada.
```

**Qué salió:** creó `backend/tests/unit/task_is_overdue.spec.ts` con los 5 bordes. 4 pasan y 1 falla: una tarea `done` con la fecha pasada sale vencida. Justo después se reinició VS Code y se cortó la sesión.

## Prompt 4

**Modelo:** Opus 5.5, esfuerzo medium
**Herramienta:** Claude Code (CLI en VS Code), sesión nueva tras el reinicio de VS Code

```


La regla vive en isOverdueOn, en backend/app/models/task.ts. Crea backend/tests/unit/, que hoy no existe, y escribe ahí sus bordes, sin servidor y sin base de datos:

Fecha anterior al día de referencia, y la tarea sin hacer.

Fecha exactamente igual al día de referencia.

Fecha posterior.

Sin fecha.

Tarea ya hecha, con la fecha pasada.
```

**Qué salió:** es el mismo prompt, relanzado tras el reinicio. Vio que el fichero ya existía y cubría los 5 casos, así que no creó nada; lo ejecutó y salió lo mismo: 4 pasan y 1 falla.

## Prompt 5

**Modelo:** Opus 5.5, esfuerzo medium
**Herramienta:** Claude Code (CLI en VS Code)

```
No toques la implementación. añade un caso más que no sale de la spec: que la regla se comporte igual reciba la fecha como texto o como objeto de fecha
```

**Qué salió:** añadió el caso al final del fichero unitario y la suite quedó en 4 pasan y 2 fallan. Con un objeto de fecha la regla siempre dice «no vencida».

## Prompt 6

**Modelo:** Opus 5.5, esfuerzo medium
**Herramienta:** Claude Code (CLI en VS Code)

```
Analiza el ouptut de todos los " make test-e2e" que he lanzado (con el contrato primero, bajando solo la regla después). Me interesa cuántos de mis casos nuevos fallaron y cuántos de los que ya había siguieron en verde. Cuál de mis casos nuevos pasó
```

**Qué salió:** no funcionó como esperaba. Los `make test-e2e` se lanzaron en la terminal y su salida no queda en ningún sitio que Claude pueda leer. Lo que hizo fue volver a lanzar la suite sobre el estado actual: 45 pasan y 2 fallan; los 40 antiguos siguen en verde y de los 7 nuevos pasan 5.

## Prompt 7

**Modelo:** Opus 5.5, esfuerzo medium
**Herramienta:** Claude Code (CLI en VS Code)

```
lee y rellena prompts.md según las instrucciones de la plantilla prompts.md. Utiliza todos los prompts de hoy, incluyendo todas las sesiones de Claude, teniendo en cuenta que VS Code se ha reiniciado a la mitad de la tarea.
```

**Qué salió:** este fichero. Los prompts salen de los transcripts de las tres sesiones de hoy: una antes del reinicio (prompts 1-3) y dos después (4-5 y 6-7).
