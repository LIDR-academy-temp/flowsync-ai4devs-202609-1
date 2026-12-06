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

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Crea una barra de progreso en la interfaz. Que el tamaño cuadre con el resto de la interfaz.
```

**Qué salió:** funcionó, pero el prompt no decía qué mide la barra ni dónde va, y el modelo lo decidió solo (progreso del equipo, encima del formulario) sin preguntar ni leer la spec; además el CLI de shadcn metió un import roto (`cn`) y un paquete npm que hubo que quitar.

## Prompt 2

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
import * as React from 'react'
import { cn } from '@/lib/utils'
import { Progress as ProgressPrimitive } from 'radix-ui'

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-primary/20',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }

 busca el color de la barra de progreso en este código. cuántos colores hay escritos a pelo y en qué líneas?
```

**Qué salió:** funcionó a la primera: ningún color a pelo, solo dos referencias al token `primary` (líneas 14 y 21).

## Prompt 3

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Monta dos piezas: 
1. Escribe Un hook que avise cuando se escriba un color a pelo en frontend/src/. Vive en .claude/hooks/, se registra en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.
2. Una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nueva.
```

**Qué salió:** funcionó, pero el modelo citado (`migracion-con-vuelta.sh`) no existe en el repo; se tomaron como modelo los otros dos hooks. Las pruebas destaparon un fallo (no veía `text-white` detrás de otra clase) que se corrigió antes del commit.

## Prompt 4

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
ahora, cambia el color de la barra de progreso por un azul #7FB3D5 escrito directamente en el tsx
```

**Qué salió:** funcionó; el hook del prompt 3 avisó del literal sin bloquear, que era lo esperado. El cambio contradice la regla recién escrita en CLAUDE.md, y se dejó justificado en un comentario.

## Prompt 5

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
de dónde sacaste en la primera petición dónde aterrizó la pieza y por qué?
```

**Qué salió:** el modelo reconoció que la ubicación y el significado de la barra los decidió él, sin spec ni pregunta, y que no abrió los documentos de `openspec/` y `docs/` que encontró.

## Prompt 6

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
ahora lee prompts.md y rellena el archivo con los datos que te pide. Utiliza todos los prompts de esta sesión
```
