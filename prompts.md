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

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
de ahora en adelante, copia todos los prompts que te escriba aqui en el chat en el archiv @prompts.md con el formato que tiene el archivo.
```

**Qué salió:** registrado en este archivo; a partir de aquí cada prompt nuevo se añade como el siguiente apartado.

## Prompt 2

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Lee primero `openspec/specs/tasks/spec.md` (centrándote en el Requirement "Cuándo una tarea está vencida" y sus Scenarios) y revisa cómo están escritos y aislados los tests existentes en `backend/tests/functional/`.

Crea un nuevo archivo de test funcional en `backend/tests/functional/` (uno por cada Scenario del Requirement "Cuándo una tarea está vencida") que pruebe el comportamiento entrando por HTTP como un cliente real de la API.

Cumple estrictamente estas condiciones:
1. No modifiques ni un solo carácter fuera de `backend/tests/` (ni modelos, ni controladores, ni transformers, ni migraciones, ni configuración). Solo crea/edita archivos de test dentro de `backend/tests/functional/`.
2. No implementes ni arregles el requisito si está sin hacer o incompleto; los tests deben quedar escritos y ejecutarse sin tocar la implementación.
3. Comprueba lo que devuelve la respuesta HTTP en el cuerpo (`isOverdue`), no métodos internos.
4. Pasa siempre el día de referencia explícitamente en la petición; no uses la fecha actual ni el reloj del sistema (`Date.now()`, `new Date()` sin fecha fija, etc.).
5. Reutiliza exactamente el mecanismo de aislamiento de datos que usan los demás tests en `backend/tests/functional/`.
6. No asumas IDs fijos; usa siempre el identificador devuelto al crear cada recurso.

Al terminar, dime qué archivo creaste y qué comando debo correr para ejecutarlo (sin lanzarlo tú si no hace falta).
```

**Qué salió:** se creó `backend/tests/functional/tasks/overdue.spec.ts`; la suite se lanzó después y 5 de esos 7 tests fallan.

## Prompt 3

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
@\home\sandra\.cursor\projects\home-sandra-flowsync-ai4devs-202609-1\terminals\1.txt:12-298
```

**Qué salió:** los 5 fallos son de la lectura HTTP de la tarea: cuatro paran en `dueDate` serializada como instante, y uno en `isOverdue` que llega `false` cuando la fecha ya pasó.

## Prompt 4

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Revisa `isOverdueOn` en `backend/app/models/task.ts` y mira cómo están configuradas las suites de test en el proyecto (por ejemplo en `backend/bin/test.ts` o `backend/adonisrc.ts`).

Crea la carpeta `backend/tests/unit/` y escribe ahí tests unitarios que llamen directamente a `isOverdueOn`, sin arrancar servidor HTTP ni conectar a base de datos.

Incluye estos casos:
1. Fecha anterior al día de referencia con tarea sin hacer (pendiente).
2. Fecha exactamente igual al día de referencia.
3. Fecha posterior al día de referencia.
4. Sin fecha.
5. Tarea ya hecha (completada) con fecha pasada.
6. Mismo comportamiento pasando la fecha como string y como objeto Date.

Reglas estrictas:
- No modifiques ni una línea fuera de `backend/tests/`.
- No cambies ni implementes código de producción.

Al terminar, indícame qué archivo(s) creaste y qué comando usar para correr solo la suite unitaria.
```

**Qué salió:** se creó `backend/tests/unit/task_overdue.spec.ts`; `node ace test unit` dio 4 passed y 2 failed.

## Prompt 5

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
 Escribe los hallazgos encontrados en el formato del archivo @HALLAZGOS.md
```

**Qué salió:** las tres líneas quedaron escritas en `HALLAZGOS.md` con las cifras de `make test-e2e` y de la suite unitaria.
