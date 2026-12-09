# Prompts

Los prompts del ejercicio, en el orden en que los lancé y copiados tal cual. El del experimento es el **Prompt 1**.

Son los de la sesión en la que se hizo el ejercicio. La anterior solo sirvió para preparar el entorno y la parte A se lanzó ya en una sesión nueva.

---

## Prompt 1

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
agrega una pieza de interfaz sobre la pantalla de tareas de color rojo
```

**Qué salió:** a la primera. Es el prompt de la parte A, el del experimento: no decía qué pieza quería, y el agente eligió la barra de progreso tras leer el `README.md`.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
[Solo una captura de pantalla, sin texto: `make start` en WSL termina con «El frontend se ha parado. Cerrando el backend.»]
```

**Qué salió:** el agente encontró el fallo en lo que él mismo había hecho (instaló paquetes desde Windows y rompió los de WSL) y lo arregló.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
tlau@LST-U7:/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1$ npm run dev
npm error code ENOENT
npm error syscall open
npm error path /mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/package.json
npm error errno -2
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: /home/stlau/.npm/_logs/2026-12-09T17_51_42_599Z-debug-0.log
stlau@LST-U7:/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1$ make test
🐘 Levantando PostgreSQL (db y db-test)...
[+] up 2/2
 ✔ Container flowsync-ai4devs-202609-1-db-test-1 Healthy                 0.5s
 ✔ Container flowsync-ai4devs-202609-1-db-1      Healthy                 0.5s
🗃️  Migrando la base de desarrollo...
❯ error database/migrations/1791563239402_create_comments_table
[ error ] create table "comments" ("id" serial primary key, "task_id" integer not null, "author_id" integer not null, "body" text not null, "created_at" timestamptz not null) - relation "comments" already exists
          at parseErrorMessage (/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/backend/node_modules/pg-protocol/src/parser.ts:395:9)
          at Parser.handlePacket (/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/backend/node_modules/pg-protocol/src/parser.ts:212:19)
          at Parser.parse (/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/backend/node_modules/pg-protocol/src/parser.ts:105:30)
          at Socket.<anonymous> (/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1/backend/node_modules/pg-protocol/src/index.ts:7:48)
          at Socket.emit (node:events:514:28)
          at addChunk (node:internal/streams/readable:568:12)
          at readableAddChunkPushByteMode (node:internal/streams/readable:519:3)
          at Readable.push (node:internal/streams/readable:399:5)
          at TCP.onStreamRead (node:internal/stream_base_commons:189:23)

ℹ error: create table "comments" ("id" serial primary key, "task_id" integer
  not null, "author_id" integer not null, "body" text not null, "created_at"
  timestamptz not null) - relation "comments" already exists

 ⁃ at parseErrorMessage (node_modules/pg-protocol/src/parser.ts:395:9)

   390 ┃    const messageValue = fields.M
   391 ┃
   392 ┃    const message =
   393 ┃      name === 'notice'
   394 ┃        ? new NoticeMessage(LATEINIT_LENGTH, messageValue)
 ❯ 395 ┃        : new DatabaseError(messageValue, LATEINIT_LENGTH, name)
   396 ┃
   397 ┃    message.severity = fields.S
   398 ┃    message.code = fields.C
   399 ┃    message.detail = fields.D
   400 ┃    message.hint = fields.H

 ⁃ at Parser.handlePacket (node_modules/pg-protocol/src/parser.ts:212:19)
 ⁃ at Parser.parse (node_modules/pg-protocol/src/parser.ts:105:30)
 ⁃ at Socket.<anonymous> (node_modules/pg-protocol/src/index.ts:7:48)
 ⁃ at Socket.emit (node:events:514:28)
 ⁃ at addChunk (node:internal/streams/readable:568:12)
 ⁃ at readableAddChunkPushByteMode (node:internal/streams/readable:519:3)
 ⁃ at Readable.push (node:internal/streams/readable:399:5)
 ⁃ at TCP.onStreamRead (node:internal/stream_base_commons:189:23)

make: *** [Makefile:83: migrate] Error 1
stlau@LST-U7:/mnt/c/Users/stlau/Documents/LIdr4Dev/flowsync-ai4devs-202609-1$
```

**Qué salió:** dijo qué causaba cada error y preguntó antes de tocar la base de datos.

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
sí, aparta la tabla y migra
```

**Qué salió:** funcionó; los 69 tests en verde y los datos conservados.

## Prompt 5

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
Un hook que avise cuando se escriba un color a pelo en frontend/src/. Vive en .claude/hooks/, se registra en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.

Una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nueva. Eso un script no lo puede comprobar, y por eso va escrito donde el agente lo lee en vez de en un guardarraíl.
```

**Qué salió:** funcionó (parte B). El modelo que cito, `migracion-con-vuelta.sh`, no existe en el repo, así que el agente siguió el estilo de los hooks que sí hay.

## Prompt 6

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
mbie la barra a un azul escrito a pelo.
```

**Qué salió:** funcionó; es la prueba del guardarraíl. El prompt se envió cortado por delante (seguramente «cambie la barra…»). El hook avisó y no bloqueó.

## Prompt 7

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
ahora

En un HALLAZGOS.md en la raíz del repositorio:

Dónde aterrizó la pieza y con qué valores, con los números que contaste: dentro o fuera del catálogo, cuántos colores a pelo había antes y cuántos después.

Qué crees que decidió eso. Es la pregunta interesante del ejercicio, y la respuesta no está en ningún sitio: se deduce mirando qué información tenía delante el agente cuando escribió. Si tu resultado no es el que esperabas al leer las lecciones, dilo tal cual: es el dato del ejercicio.

Qué avisó el guardarraíl y qué no pudo ver. Un script solo caza lo que es mecánico; lo demás se queda fuera, y saber cuál es ese resto es la mitad del asunto.
```

**Qué salió:** funcionó (parte C).

## Prompt 8

**Modelo:** Opus 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
ahora rellena prompts.md con los prompts que lancé
```

**Qué salió:** este archivo.
