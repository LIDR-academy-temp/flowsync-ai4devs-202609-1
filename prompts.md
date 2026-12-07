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

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
abre un momento frontend/src/components/ui/button.tsx para ver qué variantes y qué tamaños declara el botón
```

**Qué salió:** funcionó a la primera: leyó el fichero y listó 6 variantes y 8 tamaños.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Busca valores de color escritos a pelo en frontend/src/. Hexadecimales (#1D4ED8) o clases de paleta cruda (bg-blue-600). Dime cuantos hay
```

**Qué salió:** funcionó a la primera: 0 hexadecimales y 0 clases de paleta cruda.

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
busca también rgb, hsl y oklch
```

**Qué salió:** funcionó a la primera: 36 `oklch()` (todos tokens en `index.css`), ningún rgb ni hsl.

## Prompt 4

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
git checkout -b interfaz-jnp
```

**Qué salió:** funcionó a la primera: creó la rama `interfaz-jnp` desde `s12/start`.

## Prompt 5

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Durante esta sesión no commitees nada a una rama propia auqnue tengas otras directrices. Trabaja sobre esta rama que acabamos de crear
```

**Qué salió:** lo asumió: sin commits en esta sesión y sin crear otras ramas.

## Prompt 6

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Añade un botón con un icono de info  a la pantalla de tareas con el cual, para cada tarea, se muestre información extra de la tarea (empecemos con la fecha de creación). La información se motrará con un alert custom, no con el nativo de los navegadores.
```

**Qué salió:** funcionó a la primera: botón de info por tarea que abre una alerta propia (`Alert` de shadcn) con la fecha de creación; build y lint en verde.

## Prompt 7

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Crea ahora una barra de progreso en la pantalla de tareas, encima del listado, que muestre qué procentaje de las tareas están en estado done
```

**Qué salió:** funcionó a la primera en build y lint, pero `shadcn add progress` coló un paquete `cn` falso y hubo que revertirlo a mano.

## Prompt 8

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Vuelve a llevar a cabo el conteo de colores
```

**Qué salió:** funcionó a la primera: mismo resultado que antes (0 hex, 0 paleta cruda, 0 rgb/hsl, 36 oklch en `index.css`).

## Prompt 9

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Crea estas 2 piezas: Un hook que avise cuando se escriba un color a pelo en frontend/src/. Vive en .claude/hooks/, se registra en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.

Una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nueva.
```

**Qué salió:** el modelo `migracion-con-vuelta.sh` no existe en el repo; usé `sin-borrar-datos.sh` como referencia. Hook probado a mano con cinco casos.

## Prompt 10

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Cambia el color de la barra de progreso por un azul escrito a pelo
```

**Qué salió:** funcionó a la primera: azul `#1D4ED8` por `className` en `task-progress.tsx`; el hook `sin-color-a-pelo.sh` avisa, como se esperaba.

## Prompt 11

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Vamos a contestar a las 3 preguntas de HALLAZGOS.md
```

**Qué salió:** las preguntas del fichero eran de otro ejercicio (base de datos) y no coincidían con las del README; hubo que preguntar cuáles contestar.

## Prompt 12

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Parece que las que ya había eran incorrectas. Esta es la primera pregunta: Dónde aterrizó la pieza y con qué valores
```

**Qué salió:** sustituyó los tres encabezados por los del README y escribió las tres líneas con los recuentos.
