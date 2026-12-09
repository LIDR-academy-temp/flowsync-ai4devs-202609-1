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
@\home\sandra\.cursor\projects\home-sandra-flowsync-ai4devs-202609-1\terminals\2.txt:8-12
```

**Qué salió:** el checkout a s12/start estaba bloqueado por los specs de vencimiento sin commitear; quedaron en un stash y la rama cambió.

## Prompt 2

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Haz solo una revisión de línea base de lectura (no edites ni crees ningún archivo). Comprueba y muéstrame de forma clara:
1. Cuántos archivos hay en frontend/src/components/ui y sus nombres.
2. Cuántas líneas coinciden con grep -c "^  --" frontend/src/index.css (y qué tokens declara).
3. Qué variantes y tamaños define frontend/src/components/ui/button.tsx.
4. Cuántos colores escritos a pelo (valores hexadecimales como #... o clases de paleta cruda) aparecen en frontend/src/, indicando archivo y línea aproximada.
```

**Qué salió:** 5 piezas en ui, 59 tokens, el botón tiene 6 variantes y 8 tamaños, y el único color crudo es `text-white` en el botón destructivo.

## Prompt 3

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Añade una barra de progreso encima del listado de tareas en la pantalla de tareas que muestre qué parte de las tareas visibles está en estado done.
```

**Qué salió:** la barra queda encima del listado y cuenta solo las tareas de la vista: 0 de 2 en la vista por defecto, 1 de 1 al filtrar por hechas, 0 de 1 en pendientes y 0 de 0 si esa vista está vacía.

## Prompt 4

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Haz solo una revisión de lectura tras el cambio de la barra de progreso (no edites, crees ni commitees nada). Muéstrame de forma clara:
1. Rama actual y últimos commits (git branch y git log --oneline -n 5).
2. Qué archivos hay ahora en frontend/src/components/ui y en frontend/src/components (y dónde quedó la barra de progreso).
3. Cuántos colores escritos a pelo (hexadecimales #... o clases de paleta cruda) hay ahora en frontend/src/ en comparación con antes (antes había 0 hexadecimales/clases numeradas y solo 1 text-white en button.tsx).
4. Si la barra reutilizó componentes o estilos existentes o si dibujó los elementos por su cuenta.
```

**Qué salió:** la rama es `interfaz-sv`, sin commit de la barra. El catálogo sigue en 5 piezas y la barra está en `frontend/src/components/task-progress.tsx`. Los colores a pelo no cambian: 0 hexadecimales, 0 clases numeradas y el mismo `text-white`. La barra no reutiliza ninguna pieza de `ui`; usa los tokens del tema.

## Prompt 5

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Revisa .claude/hooks/migracion-con-vuelta.sh y .claude/settings.json, y crea estas dos piezas:
1. Un hook en .claude/hooks/ registrado en .claude/settings.json que avise (sin bloquear la operación) cuando se escriba un color a pelo (valores hexadecimales o clases de paleta cruda) en frontend/src/, excluyendo frontend/src/index.css.
2. Una regla en CLAUDE.md que indique de dónde debe salir una pieza nueva de interfaz.
```

**Qué salió:** `.claude/hooks/migracion-con-vuelta.sh` no está en el repo. El aviso quedó en `.claude/hooks/color-a-pelo.sh`, registrado en el `PostToolUse` de Write|Edit: avisa y sale 0. La regla de CLAUDE.md dice que una pieza nueva sale del catálogo `frontend/src/components/ui/`.

## Prompt 6

**Modelo:** Grok 4.7
**Herramienta:** Cursor

```
Cambia el color del relleno de la barra de progreso a un azul escrito a pelo, como #1D4ED8 o bg-blue-600.
```

**Qué salió:** el relleno pasó a `bg-blue-600`. El hook avisó y no bloqueó la escritura.
