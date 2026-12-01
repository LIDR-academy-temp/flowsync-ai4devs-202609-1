# Prompts

Aquí van **todos los prompts que lanzaste** para hacer el ejercicio, en el orden en que los
lanzaste, con el modelo y la herramienta de cada uno.

Esto no es papeleo. Lo que se revisa es **cómo pediste las cosas**, no solo lo que salió: un
resultado flojo con un prompt bueno y un resultado flojo con un prompt vago necesitan feedback
distinto, y sin este archivo no se distinguen.

## Cómo rellenarlo

- Un apartado `## Prompt N` por cada prompt.
- **Pega el prompt tal cual lo lanzaste**, dentro del bloque de código, aunque ocupe diez líneas
  y aunque tenga faltas. No lo reescribas para que quede bien: el que arreglaste mentalmente
  después no es el que lanzaste.
- Incluye también los que **no funcionaron**. Suelen ser los más útiles de leer.
- `Modelo` y `Herramienta` en todos. Si cambiaste de una a otra a mitad, se nota aquí.
- `Qué salió` **siempre**, en una línea: funcionó a la primera / tuve que insistir / me inventó una ruta que no existe.

---

## Prompt 1

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Cubre con tests el requisito «Cuándo una tarea está vencida» (openspec/specs/tasks/spec.md) que hoy no tiene ninguno. No arregles la implementación. Escribe un archivo de tests funcionales que los ejerza entrando por HTTP , igual que entra la aplicación que consume este backend. Uno por Scenario. 

Cinco restricciones, y ninguna es decorativa:

No toques ni una línea fuera de backend/tests/. Ni el modelo, ni el transformer, ni el controlador.

Los tests comprueban lo que sale en la respuesta, no lo que devuelve un método interno. El campo se llama isOverdue y viaja en el cuerpo.

El día de referencia se le pasa a la petición. Nada de la fecha de hoy ni de ningún reloj.

Sigue la forma de aislamiento que ya usan los tests de backend/tests/functional/, sin inventar otra.

No des por hecho ningún identificador: usa el que te devuelva la creación.

. Finalmente Córrelo con make test-e2e y quédate con la salida entera, no solo con si pasó o no. Dejala guardada en resultadosTestE2e.md en la raiz.
```

**Qué salió:** Escribió `backend/tests/functional/tasks/overdue.spec.ts` (7 tests, uno por Scenario) sin tocar nada más; `make test-e2e` dio 44 pasan / 3 fallan, y los 3 fallos destapan que `isOverdue` nunca llega `true`. Salida guardada en `resultadosTestE2e.md`.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Baja la regla y solo la regla. 

La regla vive en isOverdueOn, en backend/app/models/task.ts. Crea backend/tests/unit/, que hoy no existe, y escribe ahí sus bordes, sin servidor y sin base de datos:

Fecha anterior al día de referencia, y la tarea sin hacer.

Fecha exactamente igual al día de referencia.

Fecha posterior.

Sin fecha.

Tarea ya hecha, con la fecha pasada.

Y añade un caso más que no sale de la spec: que la regla se comporte igual reciba la fecha como texto o como objeto de fecha. Ese no lo pide ningún requisito de producto. Sale de preguntarse cómo llega el dato de verdad, que es justo donde tu criterio no lo pone nadie por ti.

Sigue sin tocar implementación.

 Si creas una rama, dime en cual.
```

**Qué salió:** Creó `backend/tests/unit/task_overdue.spec.ts` (6 tests, sin servidor ni BD, sin rama nueva: sigue en `tests-jnp`). `node ace test unit`: 4 pasan, 2 fallan, y los fallos señalan los dos defectos reales de `isOverdueOn`.

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Crea HALLAZGOS.md en la raiz y respondamos a las siguientes preguntas. 1-> Cuántos de tus casos nuevos fallaron y cuántos de los que ya había siguieron en verde. 2 -> Cuál de tus casos nuevos PASÓ, si alguno pasó, y por qué crees que pasó. 3 -> De qué dudaste, o qué no pudiste comprobar. (esta la contestaré yo por mi cuenta, no sugieras nada)
```

**Qué salió:** Creó `HALLAZGOS.md` con las respuestas 1 y 2 (5 de 13 casos nuevos fallan; 40 de 40 preexistentes en verde; 8 pasan, 4 de ellos en falso) y dejó la 3 vacía, sin sugerir nada.
