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

Borra el ejemplo de abajo cuando escribas el primero.

---

## Prompt 1

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Vamos a cubrir el Requirement «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`. Lee sus Scenarios: son el contrato, y son elenunciado de este trabajo. Escribe UN archivo de tests funcionales que ejerza esos Scenarios entrando por HTTP, como entra el cliente que consume esta API. Uno por Scenario. Restricciones, y cada una está aquí por un motivo:
- NO toques ni una línea fuera de `backend/tests/`. Ni el modelo, ni el transformer, ni el controlador. Si crees que hay que cambiar implementación, párate y dímelo en vez de cambiarla.
- Los tests comprueban lo que sale en la RESPUESTA, no lo que devuelve ningún método interno. El campo se llama `isOverdue` y viaja en el cuerpo.
- El día de referencia se le pasa a la petición: no uses la fecha de hoy ni ningún reloj del sistema. Un test que dependa de cuándo se ejecuta es una lotería.
- Sigue la forma de aislamiento que ya usan los tests que existen en `backend/tests/functional/`, sin inventar
otra.
- No des por hecho ningún identificador: usa el que te devuelva la creación. Cuando termines, NO ejecutes
nada. Solo dime qué archivo has creado y quéScenario cubre cada test.
```

**Qué salió:** creó `backend/tests/functional/tasks/overdue.spec.ts` (7 tests, uno por Scenario) sin ejecutar nada, y avisó de que `isOverdueOn()` no tiene en cuenta el estado `done`, así que dos tests deberían fallar.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Lee el fichero prompts.md ya que contiene las instrucciones de cómo rellenar este fichero y rellena el fichero con el prompt anterior, este prompt y cualquiera que te haga a partir de ahora.
```

**Qué salió:** borró el ejemplo y registró los prompts 1 y 2.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Ejecuta los test-e2e
```

**Qué salió:** 41 pasan y 6 fallan, todos de `overdue.spec.ts`, por los mismos dos fallos de implementación (`dueDate` sale como instante y `isOverdueOn()` ignora `done`).

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
El rojo tiene dos causas distintas y las dos están en la misma función:`isOverdueOn` en`backend/app/models/task.ts`.

Baja la REGLA a un test que la llame directamente. Crea`backend/tests/unit/` y escribe ahí los casos de la regla, sin servidor y sin base de
datos:
- Fecha anterior al día de referencia, y la tarea sin hacer.
- Fecha exactamente igual al día de referencia.
- echa posterior.
- Sin fecha.
- Tarea ya hecha, con la fecha pasada.

Y añade un caso más que no sale de la spec: que la regla se comporte igual reciba la fecha como texto o como objeto de fecha. 

Sigue sin tocar implementación.
```

**Qué salió:** creó `backend/tests/unit/task_is_overdue_on.spec.ts` (9 tests). En `node ace test unit` pasan 6 y fallan 3, que aíslan las dos causas: `done` ignorado y fecha como `Date`.


## Prompt 5

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Haz el commit
```

**Qué salió:** commiteó los dos ficheros de tests, `HALLAZGOS.md` y `prompts.md`; dejó fuera el diff de `backend/.adonisjs/`, que era de la papelera y no de esta petición.
