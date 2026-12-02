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

**Modelo:** Opus 5.5 High
**Herramienta:** Claude Code

```
Estamos realizando el ejercicio del Módulo 11 — Backend: TDD y Pirámide de Test del máster AI4Devs, sobre el proyecto FlowSync.

## Contexto

Estamos trabajando en la rama `tests-jaba`, creada desde `s11/start`.

La baseline del proyecto es de 40 tests funcionales, todos en verde, y ningún test unitario.

El objetivo de este ejercicio es cubrir un requisito existente mediante tests escritos desde la especificación, sin corregir la implementación. El ejercicio termina en la fase RED del ciclo TDD.

## Tarea

Lee exclusivamente como fuente de comportamiento esperado el Requirement «Cuándo una tarea está vencida» y sus siete Scenarios, definidos en `openspec/specs/tasks/spec.md`.

Crea un único archivo:

`backend/tests/functional/tasks/overdue.spec.ts`

Escribe exactamente un test funcional por cada uno de los siete Scenarios del Requirement, entrando por HTTP, tal y como lo haría un consumidor real del backend.

## Criterios y restricciones

- Lee los tests funcionales existentes para reutilizar sus convenciones, mecanismos de autenticación, preparación de datos y aislamiento.
- Consulta la documentación de la API y las rutas necesarias para identificar cómo realizar las peticiones HTTP y cómo proporcionar el día de referencia.
- Utiliza la especificación como fuente de verdad para determinar los resultados esperados. No derives las expectativas de la implementación actual.
- No inspecciones la lógica interna de cálculo del vencimiento ni intentes diagnosticar o corregir su implementación.
- Comprueba explícitamente el valor booleano de `isOverdue` en el cuerpo de las respuestas HTTP.
- Comprueba también los códigos de estado HTTP esperados.
- Utiliza como día de referencia fijo el 15 de octubre de 2026 (`2026-10-15`), proporcionándolo en las peticiones según el contrato de la API.
- No utilices la fecha actual del sistema ni valores dependientes del momento de ejecución.
- Para el Scenario de la tarea antigua sin fecha, establece una fecha de creación fija varias semanas anterior al día de referencia.
- Utiliza la base de datos real de testing. No introduzcas mocks de la base de datos, del modelo, del controlador ni del transformer.
- Sigue el mecanismo de aislamiento que ya utilizan los tests funcionales.
- Prepara únicamente los datos necesarios para cada Scenario.
- No asumas identificadores concretos. Utiliza los identificadores devueltos al crear los recursos.
- En el Scenario de marcar una tarea como hecha, comprueba que estaba vencida antes del cambio, que deja de estarlo después y que conserva su fecha de vencimiento.
- En el Scenario de aplazar una tarea, comprueba que estaba vencida antes del cambio y que deja de estarlo en la propia respuesta HTTP de la modificación.
- Diseña los tests de las transiciones de forma que se realicen las peticiones necesarias para comprobar el cambio, aunque el valor inicial de `isOverdue` sea incorrecto.
- Utiliza nombres de tests descriptivos en castellano que permitan identificar inequívocamente el Scenario que cubren.

## Límites del encargo

Solo tienes autorización para crear `backend/tests/functional/tasks/overdue.spec.ts`.

No modifiques los tests existentes ni ningún otro fichero.

No modifiques modelos, transformers, controladores, servicios, rutas, configuración, dependencias, migraciones, documentación ni especificaciones.

No escribas tests unitarios todavía.

No intentes conseguir que los tests pasen modificando las expectativas o la implementación.

Si detectas alguna ambigüedad relevante en la especificación o no puedes identificar el contrato HTTP necesario, detente y explícala en lugar de inventar una solución.

No hagas commits, no crees ramas y no hagas push.

No ejecutes todavía la suite de tests. La ejecución y la recogida de evidencias se realizarán manualmente después de revisar el archivo generado.

## Resultado esperado

Al terminar, proporciona:

1. El archivo creado.
2. Una matriz que relacione cada Scenario del Requirement con el test que lo cubre.
3. Las rutas HTTP utilizadas y cómo se proporciona el día de referencia.
4. El mecanismo de aislamiento y preparación de datos empleado.
5. Cualquier decisión, duda o limitación encontrada.
6. Confirmación de que no has modificado ningún otro fichero.

Recuerda: el objetivo es comprobar el comportamiento especificado, no conseguir una suite en verde.
```

**Qué salió:** Funcionó a la primera. Creó los siete tests funcionales sin modificar la implementación. La ejecución manual de make test-e2e devolvió 44 tests en verde y 3 en rojo, manteniendo los 40 originales en verde.


## Prompt 2

**Modelo:** Opus 5.5 High
**Herramienta:** Claude Code

```
Estamos realizando el ejercicio del Módulo 11 — Backend: TDD y Pirámide de Test del máster AI4Devs, sobre el proyecto FlowSync.

## Contexto

Estamos trabajando en la rama `tests-jaba`, creada desde `s11/start`.

La Parte A del ejercicio ya está realizada y existe un archivo de tests funcionales en `backend/tests/functional/tasks/overdue.spec.ts`. No debes modificarlo.

Ahora vamos a realizar exclusivamente la Parte B: comprobar de forma aislada la regla de negocio del vencimiento de una tarea.

El ejercicio termina en la fase RED del ciclo TDD. No debemos corregir la implementación.

## Tarea

Lee el Requirement «Cuándo una tarea está vencida» de `openspec/specs/tasks/spec.md`.

La regla que debemos comprobar vive en el método `isOverdueOn` de `backend/app/models/task.ts`.

Crea el directorio `backend/tests/unit/`, que actualmente no existe, y un único archivo:

`backend/tests/unit/tasks/overdue.spec.ts`

Escribe exactamente seis tests unitarios que invoquen directamente el método `isOverdueOn`, sin pasar por HTTP, sin arrancar un servidor HTTP y sin utilizar la base de datos.

Los seis casos que debes cubrir son:

1. Una tarea no hecha cuya fecha de vencimiento es anterior al día de referencia está vencida.
2. Una tarea no hecha cuya fecha de vencimiento es exactamente igual al día de referencia no está vencida.
3. Una tarea no hecha cuya fecha de vencimiento es posterior al día de referencia no está vencida.
4. Una tarea sin fecha de vencimiento no está vencida.
5. Una tarea en estado `done` cuya fecha de vencimiento es anterior al día de referencia no está vencida.
6. La regla se comporta igual cuando recibe la fecha como texto o como objeto de fecha.

## Criterios y restricciones

- Utiliza la especificación como única fuente de verdad para determinar los resultados esperados.
- Consulta el modelo Task únicamente para identificar la firma del método, los tipos de datos y la forma de instanciar una tarea sin persistirla.
- No derives las expectativas de los tests del comportamiento actual de la implementación.
- Utiliza Japa y respeta las convenciones del proyecto.
- Utiliza como día de referencia fijo `2026-10-15`.
- Utiliza `2026-10-14` como fecha anterior y `2026-10-16` como fecha posterior.
- No utilices la fecha ni la hora actual del sistema.
- Instancia únicamente los objetos y datos necesarios para comprobar cada caso.
- No persistas ninguna tarea ni ningún otro recurso en la base de datos.
- No utilices factories que dependan de la base de datos o del reloj.
- No introduzcas mocks de la regla que estamos comprobando.
- No arranques un servidor HTTP ni realices peticiones HTTP.
- Utiliza aserciones booleanas estrictas para comprobar los resultados.
- Para el sexto caso, identifica qué representación de la fecha debe aceptar la regla como texto y qué tipo de objeto de fecha utiliza realmente el proyecto.
- El sexto caso debe comprobar tanto la equivalencia entre ambas representaciones como el resultado correcto según la especificación. No es suficiente con comprobar que ambos resultados son iguales, porque podrían ser igualmente incorrectos.
- No utilices conversiones artificiales en los tests que oculten una posible diferencia de comportamiento entre las representaciones.
- Si la firma actual del método no admite alguna representación exigida por el ejercicio, explica esa limitación. No modifiques la implementación ni fuerces silenciosamente los tipos para ocultarla.
- Utiliza nombres descriptivos en castellano que identifiquen la regla o el borde que protege cada test.

## Límites del encargo

Solo tienes autorización para crear `backend/tests/unit/tasks/overdue.spec.ts`.

No modifiques los tests funcionales existentes ni ningún otro fichero.

No modifiques el modelo Task, el método `isOverdueOn`, los transformers, los controladores, la configuración, el bootstrap de testing, las dependencias, las migraciones, la documentación ni las especificaciones.

No intentes corregir la implementación para que los tests pasen.

Si encuentras alguna ambigüedad o limitación técnica que impida realizar correctamente alguno de los casos, explícala en lugar de inventar una solución.

No hagas commits, no crees ramas y no hagas push.

No ejecutes todavía la suite de tests. La ejecución y la recogida de evidencias se realizarán manualmente después de revisar el archivo generado.

## Resultado esperado

Al terminar, proporciona:

1. El archivo creado.
2. Una tabla con los seis casos, sus entradas y los resultados esperados.
3. Una explicación de cómo se instancia el modelo sin utilizar la base de datos.
4. Una explicación de cómo has abordado el caso de equivalencia entre fecha como texto y como objeto.
5. Cualquier decisión, duda o limitación encontrada.
6. Confirmación de que no has modificado ningún otro fichero.

Recuerda: estamos comprobando la regla de negocio especificada, no intentando conseguir una suite en verde.
```

**Qué salió:** Funcionó a la primera. Creó los seis tests unitarios sin modificar la implementación. Detectó una limitación en la firma de isOverdueOn y utilizó @ts-expect-error de forma explícita para comprobar el comportamiento con DateTime. La ejecución devolvió 4 tests en verde y 2 en rojo.
