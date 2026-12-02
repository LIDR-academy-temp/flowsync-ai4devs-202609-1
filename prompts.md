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

---

## Prompt 1

**Modelo:** Composer
**Herramienta:** Cursor

```
Lee el Requirement «Cuándo una tarea está vencida» en openspec/specs/tasks/spec.md
(solo ese Requirement y sus Scenarios). Lista los Scenarios en una tabla:
nombre | condición WHEN | isOverdue esperado.
No escribas código. No abras el modelo ni el transformer.
```

**Qué salió:** funcionó a la primera.

## Prompt 2

**Modelo:** Composer
**Herramienta:** Cursor

```
Cubre con tests funcionales el Requirement «Cuándo una tarea está vencida»
de openspec/specs/tasks/spec.md.
Restricciones (ninguna es opcional):
- Solo puedes crear/editar ficheros bajo backend/tests/. Si necesitas tocar
  modelo, transformer, controlador o rutas: PARA y dímelo; no lo hagas.
- Un test por Scenario del Requirement. No inventes Scenarios de otros Requirements.
- Entran por HTTP (apiClient de Japa), como el cliente real.
- Comprueban el campo isOverdue en la respuesta JSON, no métodos internos.
- El día de referencia se pasa en la petición (query/body `today`). Prohibido
  Date.now(), new Date() del reloj del sistema, o “hoy”.
- Aislamiento: igual que backend/tests/functional/tasks/ (withGlobalTransaction).
- No asumas IDs: usa el que devuelva la creación.
- Mira la forma de assignee.spec.ts / trash.spec.ts y docs/capabilities/tasks/README.md
  para saber qué rutas llevan isOverdue (GET /tasks/:id y PUT .../due-date)
  y cómo se cambia estado o fecha.
Al terminar: corre `make test-e2e` y pégame la salida COMPLETA.
No arregles ningún fallo de implementación.
```

**Qué salió:** creó `backend/tests/functional/tasks/overdue.spec.ts` (7 tests, uno por Scenario). `make test-e2e` → 43 passed, 4 failed. Fallaron los que esperan `isOverdue: true` (la API devolvió `false`) y uno que compara `dueDate` (`2026-08-19T00:00:00.000Z` vs `2026-08-19`). No se tocó implementación.

## Prompt 3

**Modelo:** Composer
**Herramienta:** Cursor

```
Prompt 3 — Parte B (unit)

Sin tocar nada fuera de backend/tests/: crea backend/tests/unit/ y cubre
los bordes de Task.isOverdueOn (backend/app/models/task.ts) SIN servidor ni BD.
Casos mínimos:
1. dueDate anterior al día de referencia, status no done → true
2. dueDate igual al día de referencia → false
3. dueDate posterior → false
4. dueDate null → false
5. status done con dueDate pasada → false
6. EXTRA (no está en la spec de producto): la regla se comporta igual si
   dueDate llega como string ISO o como objeto Date.
Sigue el estilo Japa del repo. Corre `make test-unit` y pega la salida entera.
No arregles isOverdueOn aunque falle.
```

**Qué salió:** creó `backend/tests/unit/task_is_overdue_on.spec.ts` (6 tests, sin servidor ni BD). `make test-unit` → 4 passed, 2 failed. Fallaron: (5) `status done` sigue devolviendo `true` (no mira el estado) y (6) EXTRA `Date` no coincide con el string del día. No se tocó `isOverdueOn`.

## Prompt 4

**Modelo:** Composer
**Herramienta:** Cursor

```
Prompt 4 — Hallazgos (después de ver el rojo)

Con la salida real de make test-e2e y make test-unit que te acabo de pasar,
redacta HALLAZGOS.md con EXACTAMENTE estas tres líneas (una por punto):
1) Cuántos de mis casos NUEVOS fallaron y cuántos de los que YA HABÍA
   siguieron en verde (cifras de pantalla).
2) Cuál de mis casos nuevos PASÓ (si alguno) y por qué creo que pasó,
   mirando qué tienen en común los que fallaron.
3) De qué dudé o qué no pude comprobar.
Sin reescribir tests. Sin tocar implementación.
```

**Qué salió:** escribió `HALLAZGOS.md` con exactamente 3 líneas; sin reescribir tests ni tocar implementación.

