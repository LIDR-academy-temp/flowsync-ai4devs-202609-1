# Resultados de `make test-e2e`

Salida completa del comando (código de salida 2). Solo se han quitado las secuencias de color ANSI para que se lea en Markdown.

```
🐘 Levantando PostgreSQL (db y db-test)...
 Container flowsync-ai4devs-202609-1-temp-db-1 Running 
 Container flowsync-ai4devs-202609-1-temp-db-test-1 Running 
 Container flowsync-ai4devs-202609-1-temp-db-test-1 Waiting 
 Container flowsync-ai4devs-202609-1-temp-db-1 Waiting 
 Container flowsync-ai4devs-202609-1-temp-db-test-1 Healthy 
 Container flowsync-ai4devs-202609-1-temp-db-1 Healthy 
🗃️  Migrando la base de desarrollo...
Already up to date
❯ Scanned "pg" database and found 3 tables
❯ Scanned table auth_access_tokens
❯ Scanned table tasks
❯ Scanned table users
❯ Creating schema classes for scanned tables
[ success ] Schema classes generated (63 ms)
🗃️  Migrando la base de pruebas...
Already up to date
❯ Scanned "pg" database and found 3 tables
❯ Scanned table auth_access_tokens
❯ Scanned table tasks
❯ Scanned table users
❯ Creating schema classes for scanned tables
[ success ] Schema classes generated (52 ms)
[ info ] loading hooks...
[ info ] generating indexes...
[ info ] codegen: created 5 file(s)
[ info ] booting application to run tests...
✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✔✖✔✔✔✖✔✖✔✔✔✔✔✔{"level":40,"time":1796129792082,"pid":211746,"hostname":"PLX10607-010","request_id":"855db73e-1c50-43cb-a2dc-67e7045852a0","x-request-id":"855db73e-1c50-43cb-a2dc-67e7045852a0","msg":"Row not found"}
{"level":40,"time":1796129792094,"pid":211746,"hostname":"PLX10607-010","request_id":"6606bb99-715d-4e65-9055-20c7bd005cff","x-request-id":"6606bb99-715d-4e65-9055-20c7bd005cff","msg":"Row not found"}
{"level":40,"time":1796129792124,"pid":211746,"hostname":"PLX10607-010","request_id":"e94471ca-499c-4276-922e-58f9aeaa4de3","x-request-id":"e94471ca-499c-4276-922e-58f9aeaa4de3","msg":"Row not found"}
✔✔{"level":40,"time":1796129792331,"pid":211746,"hostname":"PLX10607-010","request_id":"4ecac81d-f587-4217-9af8-5a62fc409d9b","x-request-id":"4ecac81d-f587-4217-9af8-5a62fc409d9b","msg":"Row not found"}
{"level":40,"time":1796129792339,"pid":211746,"hostname":"PLX10607-010","request_id":"5c2dd632-5526-4c75-af55-718b540f7557","x-request-id":"5c2dd632-5526-4c75-af55-718b540f7557","msg":"Row not found"}
{"level":40,"time":1796129792346,"pid":211746,"hostname":"PLX10607-010","request_id":"082b001c-3182-4927-b687-7e790f6aed9e","x-request-id":"082b001c-3182-4927-b687-7e790f6aed9e","msg":"Row not found"}
✔{"level":40,"time":1796129792445,"pid":211746,"hostname":"PLX10607-010","request_id":"0154d25a-6e58-4412-b817-cbdeb22bef79","x-request-id":"0154d25a-6e58-4412-b817-cbdeb22bef79","msg":"Row not found"}
{"level":40,"time":1796129792456,"pid":211746,"hostname":"PLX10607-010","request_id":"173a03bf-f9d7-4a13-9537-61196db8a08a","x-request-id":"173a03bf-f9d7-4a13-9537-61196db8a08a","msg":"Row not found"}
{"level":40,"time":1796129792464,"pid":211746,"hostname":"PLX10607-010","request_id":"8523df4a-fd92-4d13-9129-4394a1bc9f7e","x-request-id":"8523df4a-fd92-4d13-9129-4394a1bc9f7e","msg":"Row not found"}
✔{"level":40,"time":1796129792557,"pid":211746,"hostname":"PLX10607-010","request_id":"31f8f499-a627-4e5f-af7a-887c43cb3e0d","x-request-id":"31f8f499-a627-4e5f-af7a-887c43cb3e0d","msg":"Row not found"}
{"level":40,"time":1796129792566,"pid":211746,"hostname":"PLX10607-010","request_id":"ba9cd86d-12e0-446c-a921-6a6a477edb02","x-request-id":"ba9cd86d-12e0-446c-a921-6a6a477edb02","msg":"Row not found"}
{"level":40,"time":1796129792575,"pid":211746,"hostname":"PLX10607-010","request_id":"c4b18b0e-f523-4a63-b511-91865d496e7a","x-request-id":"c4b18b0e-f523-4a63-b511-91865d496e7a","msg":"Row not found"}
✔✔✔✔✔{"level":40,"time":1796129793076,"pid":211746,"hostname":"PLX10607-010","request_id":"c93ed557-c097-4ab7-ba6d-405da54822e0","x-request-id":"c93ed557-c097-4ab7-ba6d-405da54822e0","msg":"Row not found"}
✔{"level":40,"time":1796129793155,"pid":211746,"hostname":"PLX10607-010","request_id":"52301e3a-3787-4c16-81ba-309e4ee19879","x-request-id":"52301e3a-3787-4c16-81ba-309e4ee19879","msg":"Row not found"}
✔
 ERRORS 

❯ Tasks | cuándo una tarea está vencida / fecha del día anterior: la tarea llega marcada como vencida

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:83:12)

   78 ┃      const token = await sesion(client)
   79 ┃      const id = await tarea(client, token, { dueDate: '2026-08-12' })
   80 ┃  
   81 ┃      const lectura = await consultar(client, token, id, '2026-08-13')
   82 ┃  
 ❯ 83 ┃      assert.isTrue(lectura.isOverdue)
   84 ┃    })
   85 ┃  
   86 ┃    test('vencer hoy todavía no es estar vencida', async ({ client, assert }) => {
   87 ┃      const token = await sesion(client)
   88 ┃      const id = await tarea(client, token, { dueDate: '2026-08-13' })

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
[1/3]─

❯ Tasks | cuándo una tarea está vencida / darla por hecha la deja de vencer y conserva su fecha

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:120:12)

   115 ┃    test('darla por hecha la deja de vencer y conserva su fecha', async ({ client, assert }) => {
   116 ┃      const token = await sesion(client)
   117 ┃      const id = await tarea(client, token, { dueDate: '2026-08-12' })
   118 ┃  
   119 ┃      const antes = await consultar(client, token, id, '2026-08-13')
 ❯ 120 ┃      assert.isTrue(antes.isOverdue)
   121 ┃  
   122 ┃      const hecha = await client
   123 ┃        .patch(`/api/v1/tasks/${id}/status`)
   124 ┃        .header('Authorization', `Bearer ${token}`)
   125 ┃        .json({ status: 'done' })

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
[2/3]─

❯ Tasks | cuándo una tarea está vencida / aplazar resuelve el vencimiento en la misma respuesta del cambio

- Expected  - 1
+ Received  + 1

- true
+ false

ℹ AssertionError: expected false to be true

 ⁃ at Assert.isTrue (node_modules/@japa/assert/build/index.js:117:19)
 ⁃ at Object.executor (tests/functional/tasks/overdue.spec.ts:152:12)

   147 ┃    }) => {
   148 ┃      const token = await sesion(client)
   149 ┃      const id = await tarea(client, token, { dueDate: '2026-08-12' })
   150 ┃  
   151 ┃      const antes = await consultar(client, token, id, '2026-08-13')
 ❯ 152 ┃      assert.isTrue(antes.isOverdue)
   153 ┃  
   154 ┃      const aplazada = await client
   155 ┃        .put(`/api/v1/tasks/${id}/due-date`)
   156 ┃        .header('Authorization', `Bearer ${token}`)
   157 ┃        .json({ today: '2026-08-13', dueDate: '2026-08-20' })

 ⁃ at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
 ⁃ at async #wrapTestInTimeout (node_modules/@japa/core/build/index.js:680:4)
 ⁃ at async TestRunner.run (node_modules/@japa/core/build/index.js:710:4)
 ⁃ at async Test$1.exec (node_modules/@japa/core/build/index.js:918:3)
 ⁃ at async GroupRunner.run (node_modules/@japa/core/build/index.js:259:4)
 ⁃ at async Group$1.exec (node_modules/@japa/core/build/index.js:354:3)
 ⁃ at async SuiteRunner.run (node_modules/@japa/core/build/index.js:1100:4)
 ⁃ at async Suite$1.exec (node_modules/@japa/core/build/index.js:1175:3)
[3/3]─

 FAILED 

Tests  44 passed, 3 failed (47)
 Time  4s
make: *** [Makefile:124: test-e2e] Error 1
```
