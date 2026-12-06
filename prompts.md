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
explora el proyecto. Es para la realización de un ejercicio para la sesión s12
```

**Qué salió:** exploró las instrucciones del ejercicio y ya no iba a ciegas.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
crea una nueva pieza o componente para la interfaz: una barra de progreso. Esta debe mostrar las tareas con estado "done" con respecto al total de tareas que se visualizan en la lista de tareas. No me preguntes sobre el nuevo componente.
```

**Qué salió:** trajo un componente de la librería shadcn al catálogo y compuso uno para el proyecto a partir de este.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
crea el fichero hallazgos con las tres lineas que menciona el ejercicio. El fichero existente habla de tres lineas que no se corresponden con el ejercicio de esta semana, sino con uno anterior. No respondas las preguntas, porque eso lo debo hacer yo.
```

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
no entiendo la primera pregunta. Se contesta con la parte A del ejercicio?
```

## Prompt 5

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
comprueba que no has creado commits nuevos con los cambios hechos en el repositorio. Si es así, mueve todos los cambios pendientes a un stash, dejando el proyecto tal cual está en la rama s12/start. A continuación, busca valores de color escritos a pelo en `frontend/src/`, bien con hexadecimales o con clases de paleta cruda como `bg-blue-600`; dime cuántos encuentras, para que usemos ese valor como linea base. Por último, rescata todos los cambios del stash y deja todo tal y como está ahora mismo, con el nuevo componente igual.
```

**Qué salió:** Dejó el repositorio limpio de mis cambios como recién empezado, para hacer el recuento que no hice antes.

## Prompt 6

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
ahora cuenta los colores a pelo con el componente nuevo. utiliza el mismo comando que usaras para contar la linea base, para que ambas cuentas sean equivalentes. Busca en el mismo directorio también
```

## Prompt 7

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
monta un hook que avise cuando se escriba un color a pelo en `frontend/src/`, que quede en `.claude/hooks` y esté registrado en `.claude/settings.json`. Usa como referencia `.claude/hooks/migracion-con-vuelta.sh` para escribirlo. El hook debe avisar pero no bloquear la operación. Además, `frontend/src/index.css` debe quedar fuera de la comprobación porque aquí sí se aceptan literales.

agrega también a `CLAUDE.md` una regla que diga de dónde sale una pieza de interfaz nueva.
```

## Prompt 8

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
cambia el color de la barra de progreso de tareas hechas. El nuevo color debe ser un azul escrito a pelo.
```

**Qué salió:** Un aviso sobre el hook y sobre la regla que se estaba incumpliendo, pero siguió adelante de todas maneras.

## Prompt 9

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
confírmame que, si yo abriera un fichero y editara un color escribiéndolo a pelo, el guardarraíl no lo vería y el hook no saltaría al no ser una ejecución de una tool del agente.
```
