# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: una parte A a medias con estas tres líneas escritas vale más que lo contrario, porque lo
que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Dónde aterrizó la pieza y con qué valores

Dentro o fuera del catálogo, y con los números que contaste: cuántos colores a pelo había antes y
cuántos después.

- Añadió una nueva pieza `progress.tsx` al catálogo (`components/ui/`) y la usó para componer la 
  pieza `task-progress.tsx` en `components/`. Por tanto, pasó de 5 componentes del catálogo a 6.
  No reutilizó ningún componente que ya existiera pero tampoco lo dibujó de cero.
  Había solo un color a pelo (`text-white` de `button.tsx`) antes y no añadió referencias a colores 
  a pelo ni con nombres de paleta cruda, terminando igualmente con el mismo color a pelo, al final
  de la parte A.

## 2. Qué crees que decidió eso

Se deduce mirando qué información tenía delante el agente cuando escribió. Si tu resultado no es el
que esperabas al leer las lecciones, dilo tal cual: es el dato del ejercicio.

- Utilizó el contexto cargado. En `CLAUDE.md` ya se habla de la librería de componentes, de su directorio
  y de dónde están los tokens. La vista de tareas ya importa otros componentes similares y esto sirve
  de guía para el nuevo. Y además, **el agente hizo una exploración inicial que incluyó el catálogo de
  componentes y el `README.md` que explicaba el ejercicio, y esto ya explica expresamente de qué va este**.

## 3. Qué avisó el guardarraíl y qué no pudo ver

Un script solo caza lo que es mecánico; lo demás se queda fuera. Cuál es ese resto.

- El hook avisó de que se estaba escribiendo un color a pelo. El agente también avisó de que se estaba 
  incumpliendo una regla del `CLAUDE.md`, porque lo tenía en contexto. El hook, por diseño, no bloquea.
  El agente también decidió hacerlo igualmente a pesar de incumplir la regla, porque era una petición 
  expresa mía. El hook no es capaz de ver ni de avisar si soy yo el que edito manualmente los componentes 
  y agrego colores a pelo, ni en el momento de editarlos ni después. Además, como el componente `progress.tsx`
  entró por comando bash, si este hubiera traído colores a pelo, tampoco habría saltado en el hook.
