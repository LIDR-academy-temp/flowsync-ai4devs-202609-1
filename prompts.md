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
A partir de ahora, para cada petición que te haga debes escribirla en el fichero prompts.md de forma literal a como yo la escribo, siguiendo la plantilla que ya se enceuntra en ese fichero. Puedes empezar escribiendo este prompt, y eliminando la plantilla para que solo haya un "Prompt 1".
```

**Qué salió:** funcionó a la primera: el ejemplo de la plantilla se sustituyó por este prompt.

## Prompt 2

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
vamos a trabajar con el requerimiento de @openspec/specs/tasks/spec.md "Cuándo una tarea está vencida", que tiene siete scenarios. Escribe un archivo de tests funcionales para todos ellos que los ejerza entrando por HTTP igual que la aplicación que consume este backend. Debe haber un test para cada scenario declarado en el requirement. Debe quedar en backend/tests/. El objetivo es crear los tests, no que queden en verde: NO CORRIJAS NI MODIFIQUES EL CÓDIGO. Los tests deben comprobar lo que sale en la respuesta, no el retorno de ningún método interno. El campo se llama `isOverdue` y viaja en el cuerpo. El día de referencia se pasa a la petición, no se toma la fecha actual ni se usa ningún reloj. Sigue la misma forma de aislamiento que ya están usando los tests de backend/tests/functional/. No des por hecho ningún identificador: usa el que te devuelva la creación.
```

**Qué salió:** creó 7 tests e2e.

## Prompt 3

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
ahora crea los tests unitarios necesarios para la regla, que vive en `isOverdueOn` de @backend/app/models/task.ts. Hay que crear para ello backend/tests/unit/. Escribe allí los bordes de la regla, sin servidor ni base de datos:
- fecha anterior al día de referencia, y la tarea sin hacer.
- fecha exactamente igual al día de referencia.
- fecha posterior.
- sin fecha.
- tarea ya hecha, con la fecha pasada.
Además agrega un caso más que no sale en la spec: que la regla se comporte igual tanto si recibe la fecha como string como si la recibe como objeto de fecha. Para estos tests tampoco debes tocar la implementación ni corregir nada.
```

**Qué salió:** creó 6 tests unitarios.

## Prompt 4

**Modelo:** Opus 5.5
**Herramienta:** Claude Code

```
valida y opina sobre mis conclusiones:

solo fallan aquellos tests funcionales que esperan isOverdue en true. Y de los que pasan en verde, todos ellos esperaban isOverdue en false. Es decir, nunca es verdadero el campo.
bajando a los unitarios, todos aquellos que esperaban isOverdue a true funcionaron bien. Por tanto, el problema no parece ser por la regla. Además, el que compara los resultados de los mismos casos usando fechas string o Date falló. Todo indica que, cuando las fechas son Date (en los e2e las fechas las entrega la base de datos en Date), falla por los tipos de datos.
además, el test e2e que miraba la tarea hecha fallaba y no se podía saber la razón. Con los unitarios veo que el test que valida que la única razón para dar una tarea por no vencida es el estado done falló; esto señala directamente al umbral del estado done como causante, en la regla. Al comprobar esto en la implementación veo que no se usa el estado para nada, al calcular si está vencida, por lo que falta implementar esta regla y es normal que quede en rojo entonces el unitario.
```
