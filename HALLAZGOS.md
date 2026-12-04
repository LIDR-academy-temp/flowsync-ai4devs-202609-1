# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Cuántos de tus casos nuevos fallaron y cuántos de los que ya había siguieron en verde

Creé 7 casos nuevos e2e. De estos, fallaron 3 y pasaron en verde 4. De los tres que fallaron, siempre fallaron
al esperar que `isOverdue` fuera `true`. Dos de ellos, en comprobaciones previas a lo que mide su scenario.

## 2. Cuál de tus casos nuevos PASÓ, si alguno pasó, y por qué crees que pasó.

Pasaron cuatro casos en verde. De ellos, en todos se esperaba valor `false` en `isOverdue`. Esto, junto a lo
explicado en la linea 1 demuestra que `isOverdue` nunca viene a `true`. Los otros 40 tests que ya pasaban antes
siguen pasando en verde. Sobre "una tarea hecha con la fecha pasada no llega vencida", viendo el resultado de 
los unitarios, es un verde falso debido a que la comprobación de fecha da siempre `false`, no por la condición
de tarea hecha.

## 3. De qué dudaste, o qué no pudiste comprobar

Dudo de que los valores `false` de los cuatro casos en verde sean correctos y que se haya podido hacer una 
comparación verdadera de fechas entre dos fechas verdaderas y bien formadas. Lo pude comprobar con los tests
unitarios implementados en la parte B. El test que evalúa si los resultados son los mismos con strings que
con objetos Date lo revela: el problema son los tipos de datos para las fechas. Además, los tests unitarios
que esperan `isOverdue`a `true` funcionaron bien. Eso significa que el fallo está en el nivel de los funcionales,
que pueblan la tarea desde los datos entregados por la base. Además, los tests unitarios también desvelan que
el umbral de tener la tarea hecha implica no estar vencida no funciona tampoco. Es porque en ningún momento se
comprueba el estado de la tarea para declararla vencida; solo se atiende a las fechas. Esto no se ve en el nivel
de los funcionales porque no hay resolución suficiente para ver por qué falla el test (en aquel caso, fue por
el tema de los tipos de datos).

# Salida make test-e2e

```
[ info ] loading hooks...
[ info ] generating indexes...
[ info ] codegen: created 5 file(s)
[ info ] booting application to run tests...

functional / Auth | iniciales (tests/functional/auth/initials.spec.ts)
  ✔ un nombre de dos palabras da la inicial de cada una (174.74ms)
  ✔ un nombre de una palabra da sus dos primeras letras (78.63ms)
  ✔ sin nombre, las iniciales salen del email (84.31ms)

functional / Auth | login (tests/functional/auth/login.spec.ts)
  ✔ con las credenciales correctas se emite un token que autentica (81.72ms)
  ✔ una contraseña equivocada no emite token (76.9ms)
  ✔ un email desconocido responde igual que una contraseña equivocada (150.61ms)
  ✔ un email mal formado se rechaza antes de comprobar credenciales (4.37ms)

functional / Auth | sesión (tests/functional/auth/session.spec.ts)
  ✔ el perfil devuelve la cuenta del token presentado (76.69ms)
  ✔ sin cabecera de autorización no se devuelve nada de la cuenta (74.22ms)
  ✔ un token inventado no abre las rutas de cuenta (78.47ms)
  ✔ cerrar sesión invalida el token usado (79.29ms)
  ✔ cerrar una sesión no cierra las demás de la misma cuenta (113.54ms)
  ✔ el registro y el login siguen siendo públicos (41.25ms)

functional / Auth | registro (tests/functional/auth/signup.spec.ts)
  ✔ registrarse devuelve la cuenta y un token que ya sirve (43.23ms)
  ✔ una cuenta puede quedarse sin nombre (38.42ms)
  ✔ la contraseña nunca sale en la respuesta (37.57ms)
  ✔ una contraseña corta se rechaza y no crea cuenta (3.97ms)
  ✔ la confirmación tiene que coincidir (5.53ms)
  ✔ un email mal formado se rechaza (3.06ms)
  ✔ un email ya registrado no crea una segunda cuenta (39.98ms)

functional / Tasks | responsable (tests/functional/tasks/assignee.spec.ts)
  ✔ el responsable llega con su nombre y sus iniciales (188.87ms)
  ✔ la tarea no filtra datos de la cuenta de su responsable (87.6ms)
  ✔ un responsable sin nombre llega sin nombre pero con iniciales (88.02ms)

functional / Tasks | cuándo una tarea está vencida (tests/functional/tasks/overdue.spec.ts)
  ✖ fecha del día anterior: llega vencida (92.54ms)
  ✔ vencer hoy todavía no es estar vencida (87.35ms)
  ✔ fecha futura: no llega vencida (84.2ms)
  ✔ sin fecha no se vence nunca, por antigua que sea (79.44ms)
  ✖ darla por hecha la deja de vencer y conserva la fecha (84.69ms)
  ✔ una tarea hecha con la fecha pasada no llega vencida (95.25ms)
  ✖ aplazar resuelve el vencimiento en la misma respuesta (84.9ms)

functional / Tasks | papelera (tests/functional/tasks/trash.spec.ts)
  ✔ CA-1 | borrar una tarea la quita de la lista (97.11ms)
  ✔ CA-2 | desaparece para todo el equipo, no solo para quien borra (157.37ms)
  ✔ CA-3 | se puede borrar una tarea ajena, sin permiso especial (146.57ms)
  ✔ CA-8 | la papelera lleva la tarea, con quién la llevaba y cuándo se borró (160.6ms)
  ✔ CA-8 | una papelera sin nada es una lista vacía, no un error (76.4ms)
  ✔ CA-8b | restaurar la devuelve tal cual y la saca de la papelera (175.58ms)
[16:55:43.160] WARN (79157): Row not found
    request_id: "214aa25b-4be7-4fd0-aa88-af29c2557cad"
    x-request-id: "214aa25b-4be7-4fd0-aa88-af29c2557cad"
[16:55:43.173] WARN (79157): Row not found
    request_id: "402bbe9c-81dc-4bee-bb78-d517b4a622d6"
    x-request-id: "402bbe9c-81dc-4bee-bb78-d517b4a622d6"
[16:55:43.196] WARN (79157): Row not found
    request_id: "9661b740-ac9b-41e2-93c8-9491fc8dd919"
    x-request-id: "9661b740-ac9b-41e2-93c8-9491fc8dd919"
  ✔ CA-8b | restaurar una tarea que no está en la papelera es «no existe» (114.73ms)
  ✔ CA-8c | no sale en la lista, ni sin filtro ni con ninguno (106.44ms)
[16:55:43.395] WARN (79157): Row not found
    request_id: "69b8ca4b-5f48-449f-8869-072a42b47d64"
    x-request-id: "69b8ca4b-5f48-449f-8869-072a42b47d64"
[16:55:43.403] WARN (79157): Row not found
    request_id: "79c2e7cc-6950-4197-a1f9-d42611171348"
    x-request-id: "79c2e7cc-6950-4197-a1f9-d42611171348"
[16:55:43.410] WARN (79157): Row not found
    request_id: "440a58c3-cd38-4e00-99ac-fa3807718bd6"
    x-request-id: "440a58c3-cd38-4e00-99ac-fa3807718bd6"
  ✔ CA-8c | tampoco se abre por su identificador (111.8ms)
[16:55:43.507] WARN (79157): Row not found
    request_id: "0ccf0e42-8255-472e-b5dc-c4e8bfae5e9d"
    x-request-id: "0ccf0e42-8255-472e-b5dc-c4e8bfae5e9d"
[16:55:43.513] WARN (79157): Row not found
    request_id: "381218a2-fd62-4df3-a79e-9927e42c88a4"
    x-request-id: "381218a2-fd62-4df3-a79e-9927e42c88a4"
[16:55:43.522] WARN (79157): Row not found
    request_id: "c7c88e00-9221-4d8a-b574-40ebb745817d"
    x-request-id: "c7c88e00-9221-4d8a-b574-40ebb745817d"
  ✔ CA-8c | no se le puede cambiar el estado (106.76ms)
[16:55:43.613] WARN (79157): Row not found
    request_id: "483a320f-4107-4519-8a0a-d9428ef5cb1b"
    x-request-id: "483a320f-4107-4519-8a0a-d9428ef5cb1b"
[16:55:43.621] WARN (79157): Row not found
    request_id: "cacf5ce9-5aba-4766-ad9e-b9095288345a"
    x-request-id: "cacf5ce9-5aba-4766-ad9e-b9095288345a"
[16:55:43.630] WARN (79157): Row not found
    request_id: "86b500ed-67ae-4c4f-bb37-6206aa3c5443"
    x-request-id: "86b500ed-67ae-4c4f-bb37-6206aa3c5443"
  ✔ CA-8c | no se le puede cambiar la fecha (107.52ms)
  ✔ CA-8c | para el resto del código la tarea borrada no existe (90.62ms)
  ✔ CA-8c | una tarea borrada por la factory tampoco se ve (80.42ms)
  ✔ CA-9 | borrar no es «marcar como hecha»: son dos caminos distintos (103.56ms)
  ✔ CA-10 | sin sesión no se borra nada, ni se ve ni se restaura (84.93ms)
[16:55:44.133] WARN (79157): Row not found
    request_id: "d9f7f36c-37d7-4d59-96d0-f658fa4722aa"
    x-request-id: "d9f7f36c-37d7-4d59-96d0-f658fa4722aa"
  ✔ CA-11 | borrar dos veces dice que ya no existe y no es un fallo del sistema (148.65ms)
[16:55:44.211] WARN (79157): Row not found
    request_id: "e5f85b44-8796-47c0-bb6d-7998df32a498"
    x-request-id: "e5f85b44-8796-47c0-bb6d-7998df32a498"
  ✔ CA-11 | borrar una tarea que no existe es el mismo «no existe» (72.4ms)
──────────────────────────────────────────────────────────────────────────── ERRORS ───────────────────────────────────────────────────────────────────────────────

❯ Tasks | cuándo una tarea está vencida / fecha del día anterior: llega vencida

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:87:12)

   82 ┃      await ponerFecha(client, token, id, DIA_ANTERIOR)
   83 ┃  
   84 ┃      const tarea = await consultar(client, token, id)
   85 ┃  
   86 ┃      assert.equal(tarea.status, 'pending')
 ❯ 87 ┃      assert.isTrue(tarea.isOverdue)
   88 ┃    })
   89 ┃  
   90 ┃    test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
   91 ┃      const token = await sesion(client)
   92 ┃      const id = await crearTarea(client, token)

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────[1/3]─

❯ Tasks | cuándo una tarea está vencida / darla por hecha la deja de vencer y conserva la fecha

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:137:12)

   132 ┃      const id = await crearTarea(client, token)
   133 ┃      await ponerFecha(client, token, id, DIA_ANTERIOR)
   134 ┃  
   135 ┃      // Punto de partida: la tarea está vencida antes del cambio.
   136 ┃      const antes = await consultar(client, token, id)
 ❯ 137 ┃      assert.isTrue(antes.isOverdue)
   138 ┃  
   139 ┃      await ponerEstado(client, token, id, 'done')
   140 ┃  
   141 ┃      const despues = await consultar(client, token, id)
   142 ┃  

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────[2/3]─

❯ Tasks | cuándo una tarea está vencida / aplazar resuelve el vencimiento en la misma respuesta

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:167:12)

   162 ┃      const id = await crearTarea(client, token)
   163 ┃      await ponerFecha(client, token, id, DIA_ANTERIOR)
   164 ┃  
   165 ┃      // Punto de partida: la tarea está vencida antes de aplazarla.
   166 ┃      const antes = await consultar(client, token, id)
 ❯ 167 ┃      assert.isTrue(antes.isOverdue)
   168 ┃  
   169 ┃      const aplazada = await ponerFecha(client, token, id, DIA_POSTERIOR)
   170 ┃  
   171 ┃      assert.isFalse(aplazada.body().data.isOverdue)
   172 ┃    })

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────[3/3]─

 FAILED 

Tests  44 passed, 3 failed (47)
 Time  4s
make: *** [Makefile:124: test-e2e] Error 1
```
