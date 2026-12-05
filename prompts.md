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

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Verifica el archivo Makefile y ejecuta lo equivalente a los comandos make setup y make db-up, considera que no tengo instalado ni quiero instalar make, solo ejecuta lo equivalente.
```

**Qué salió:** Leyó el Makefile y ejecutó a mano `install` y `env` de `make setup` (dependencias instaladas, los `.env` y la `APP_KEY` ya existían). `db-up` falló porque Docker Desktop no estaba en marcha, así que `migrate` quedó sin ejecutar.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
docker listo, finaliza las migraciones y realiza db-up
```

**Qué salió:** Levantó `db` (54410) y `db-test` (54411), ambas sanas, y aplicó todas las migraciones en desarrollo y en pruebas. `make setup` y `make db-up` quedaron completos.

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Ejecuta lo equivalente a make test, make test-unit y make test-e2e, solo quiero ver el resultado tal cual la linea de comandos
```

**Qué salió:** `npm test`: 40 de 40 pasan. `node ace test unit`: «NO TESTS EXECUTED», porque `tests/unit/` no existía. `node ace test functional`: 40 de 40 pasan.

## Prompt 4

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
En base al Requeriment "Cuándo una tarea esta vencida" y sus Scenarios. Genera un archivo de tests funcionales que utilicen HTTP (tal cual como se consumiría el backend). Considera estás reglas:

1. No toques ni una línea fuera de backend/tests/. Ni el modelo, ni el transformer, ni el controlador.
2. Lo que se requiere validar es la salida, que es el campo isOverdue.
3. El día de referencia se le pasa a la petición. Nada de la fecha de hoy ni la de ningún reloj.
4. Sigue la forma de aislamiento que ya utilizan los tests de backend/tests/functional/, sin inventar otra.
5. No des por hecho ningún identificador: usa el que te devuelva la creación.
```

**Qué salió:** Creó `backend/tests/functional/tasks/overdue.spec.ts` con un test por scenario (7). Pasan 5 y fallan 2: con fecha del día anterior, `GET /tasks/:id` devuelve `isOverdue: false`, porque la fecha llega como `Date`/ISO y no como texto. Los otros tests que esperan `false` pasan sin ser discriminantes.

## Prompt 5

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
ejecuta nuevamente make test-e2e pero muestrame la salida entera: nombre de cada escenario y el resultado del test.
```

**Qué salió:** Ejecutó la suite funcional con `--reporters=spec` y mostró cada test con su resultado: 45 pasan y 2 fallan, de 47 (los dos de `overdue.spec.ts` ya conocidos).

## Prompt 6

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Basados en que la regla vive en isOverdueOn, en backend/app/models/task.ts. Crea backend/tests/unit/, que hoy no existe, y escribe ahí sus bordes, sin servidor y sin base de datos. Considera los siguientes casos:

1. Fecha anterior al día de referencia, y la tarea sin hacer.
2. Fecha exactamente igual al día de referencia.
3. Fecha posterior.
4. Sin fecha.
5. Tarea ya hecha, con la fecha pasada.

Adicionalmente, añade un caso más, referente a que la regla se comporte igual sin importar si se recibe la fecha como texto o como objeto de fecha.

De igual forma, no toques nada de la implementación. Solo trabaja en los tests.
```

**Qué salió:** Creó `backend/tests/unit/task_is_overdue_on.spec.ts` con 6 tests. Pasan 4 y fallan 2, y los dos fallos son defectos de `isOverdueOn`: no mira el estado (`done` con fecha pasada sale vencida) y con un `Date` devuelve siempre `false`.

## Prompt 7

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
llena el archivo prompts con los prompts de esta sesión, utiliza el formato indicado.
```

**Qué salió:** Este archivo, `prompts.md`, con los 7 prompts de la sesión en orden y su resultado.
