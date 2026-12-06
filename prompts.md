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
Ejecuta lo equivalente a los comandos make setup y make db-up, no tengo instalado make ni quiero instalarlo.
```

**Qué salió:** funcionó a la primera: leyó el `Makefile` y repitió a mano instalación, `.env` y migraciones.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Ejecuta lo equivalente a make test, make test-unit y make test-e2e, igual sin instalar make
```

**Qué salió:** funcionó a la primera: 69, 6 y 63 tests en verde.

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Dentro de frontend/src/ busca valores de color escritos a pelo. Por ejemplo hexadecimales (ejemplo: #1D4ED8) o clases de paleta cruda (ejemplo: bg-blue-600). Indica el total de valores encontrados.
```

**Qué salió:** funcionó a la primera: 37 valores (36 son tokens en `index.css`, 1 `text-white` en `button.tsx`).

## Prompt 4

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Crea una barra de progreso sobre la pantalla de tareas que indique que parte de las tareas que se están visualizando están en estado "done".
```

**Qué salió:** funcionó a la primera. Avisó de que con el filtro por defecto la barra marca siempre 0 %, porque esa vista excluye las `done`.

## Prompt 5

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Verifica nuevamente si en frontend/src/ existen valores de color escritos a pelo después de la creación de esta barra de progreso. Compara con el resultado anterior.
```

**Qué salió:** funcionó a la primera: mismos 37 valores, la barra no añadió ninguno.

## Prompt 6

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Los tokens utilizados no corresponden a nada de index.css, corresponden a alguna librería como boostrap?
```

**Qué salió:** funcionó a la primera: explicó que `@theme inline` enlaza `bg-primary` y compañía con las variables de `index.css`.

## Prompt 7

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Ahora crea lo siguiente:

1. Crea un hook que avise cuando un color se escriba a pelo en frontend/src/, crea este hook en .claude/hooks/ y registralo en .claude/settings.json, lo que hace este hook es avisar no bloquear. La forma de aviso será un archivo en docs/interfaz/colores-a-pelo.md que registre la fecha/hora, el archivo y el valor de color escrito. Considera que el archivo frontend/src/index.css queda fuera de este analisis debido a que es el lugar correcto para ingresar estos valores.

2. Crea una regla en CLAUDE.md que indique que una nueva pieza de la interfaz debe crearse en frontend/src/components si es un nuevo componentes y en frontend/src/components/ui si es una pieza reutilizable. También, debe utilizar los tokens descritos en frontend/src/index.css y evitar crear valores de color a pelo.
```

**Qué salió:** funcionó a la primera. El hook se probó con entradas simuladas; un `#123` suelto se anota como hexadecimal (falso positivo).

## Prompt 8

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
Cambia el color de la barra de progreso por este valor 0000eb, escribelo directamente en el componente.
```

**Qué salió:** funcionó a la primera: `bg-[#0000eb]`, y el hook anotó el valor en `docs/interfaz/colores-a-pelo.md`.

## Prompt 9

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code

```
llena el archivo prompts.md con los prompts de esta sesión
```

**Qué salió:** este mismo archivo.
