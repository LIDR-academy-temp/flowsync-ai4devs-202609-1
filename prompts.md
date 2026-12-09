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

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Haz una barra de progreso sobre la pantalla de tareas, encima del listado que enseñe qué parte de las tareas que se está viendo está en estado Done
```

**Qué salió:** tuve que aclarar qué medía: tomado al pie de la letra («las que se están viendo») daba siempre 0 % o 100 %, porque la vista por defecto deja fuera las hechas. Claude preguntó y elegí «Hechas / total del equipo». Commit `2b769b6`.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
haz Un hook que avise cuando se escriba un color a pelo en frontend/src/. Guardalo en .claude/hooks/, lo registras en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.
```

**Qué salió:** el modelo que nombré (`migracion-con-vuelta.sh`) no existe ni en el disco ni en el historial; Claude lo dijo y se guio por `sin-borrar-datos.sh`. Hook `color-a-pelo.sh` hecho y probado con entradas de ejemplo. Commit `d54d4a6`.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
ahora  escribe una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nueva. Eso un script no lo puede comprobar, y por eso va escrito donde el agente lo lee en vez de en un guardarraíl que hemos creado antes
```

**Qué salió:** funcionó a la primera. Claude señaló que su propia barra del prompt 1 incumplía la regla (escrita a mano habiendo `progress` en shadcn). Commit `d3b8141`.

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
no, ahora cambia el color de la barra de progreso a este :#0000FF
```

**Qué salió:** el color entró como token `--progress` en `index.css` y la barra usa `bg-progress`, no el valor a pelo. Commit `39e362e`.

## Prompt 5

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Ahora escribe los prompts de esta sesion y debo rellenar lo que pide el fichero Hallazgos.md
```

**Qué salió:** este fichero, y un borrador de `HALLAZGOS.md` para revisar.
