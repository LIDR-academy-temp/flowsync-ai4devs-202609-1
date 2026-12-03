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

## Prompt 6

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
En los ficheros que has creado has usado los valores con nombre de src/index.css o has escrito algún color a pelo?
```

**Qué salió:** solo tokens de index.css (`primary`, `muted-foreground`); ningún color a pelo.

## Prompt 7

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Crea un hook que avise cuando se escriba un color a pelo en frontend/src/. Vive en .claude/hooks/, se registra en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.

Una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nueva.
```

**Qué salió:** el modelo migracion-con-vuelta.sh no existe en ninguna rama; copió la forma de los otros dos hooks. Hook hecho y probado con entradas simuladas (la primera versión se comía el segundo color seguido; corregido); regla añadida en CLAUDE.md.

## Prompt 8

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Cambia el color de la barra de progreso que hemos añadido para que sea azul (escribe el color a pelo)
```

**Qué salió:** barra en #1D4ED8 a pelo, en task-progress.tsx y no en ui/progress.tsx. El hook nuevo no saltó en la sesión (settings sin recargar); a mano sí avisa, en la línea 39.

## Prompt 9

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
.
```

**Qué salió:** prompt vacío; Claude preguntó qué se quería hacer.

## Prompt 10

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Quiero qeu cambies el color de la barra de progreso por un azul un poco más claro (pon el color a pelo)
```

**Qué salió:** #1D4ED8 → #3B82F6 a pelo en task-progress.tsx, cambiado con sed (el hook no lo vio); pasado al hook a mano, avisa en la línea 39. Build en verde.

## Prompt 11

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Rellena el fichero HALLAZGOS.md luego lo reviso
```

**Qué salió:** la plantilla de HALLAZGOS.md era la de s10; la sustituyó por los tres puntos de la parte C de s12, con los recuentos medidos en s12/start, en c876284 y en HEAD.

## Prompt 12

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
Lleva los commits a interfaz-LF y abre el PR
```

**Qué salió:** fast-forward de interfaz-LF con los 5 commits; el push por SSH falló (clave sin cargar) y se hizo por HTTPS con la credencial de gh. PR #72 contra s12/start del repo del curso; review adversarial lanzado.
