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
.
```

**Qué salió:** mensaje vacío; Claude preguntó qué necesitaba.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Lee el fichero prompts.md para ver cómo tienes que rellenarlo cada vez que te lance un prompt
```

**Qué salió:** lo leyó, pero había una nota de memoria que decía que no tocase prompts.md, así que preguntó antes de escribir.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
sí, vuelve a registrarlos
```

**Qué salió:** borró el ejemplo y registró los prompts 1 a 3.

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Cuenta cuántas veces aparece en algún fichero de frontend/src/ el valor #1D4ED8 o bg-blue-600
```

**Qué salió:** 0 apariciones de cada uno.

## Prompt 5

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
En la pantalla de tareas añadie un barra de progreso encima del listado, que enseñe qué parte de las tareas que se están viendo está en estado "done".
```

**Qué salió:** preguntó sobre qué tareas calcular (sobre las visibles siempre sería 0 % o 100 %); elegí «todas las del equipo». Barra hecha; el CLI de shadcn metió un paquete npm `cn` ajeno, que se revirtió.
