# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: una parte A a medias con estas tres líneas escritas vale más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras y con lo que mediste, no con lo que suponías.

## 1. Dónde aterrizó la pieza y con qué valores

- Aterrizó en las dos partes: `progress.tsx` entró en `src/components/ui/` (de 5 piezas a 6, con `npx shadcn@latest add progress`) y la barra con su texto, `task-progress.tsx`, quedó en `src/components/`; usó solo valores con nombre (`bg-primary`, `text-muted-foreground`, de los 59 `--` de `index.css`), así que los colores a pelo fueron 0 antes y 0 después de la barra, y 1 línea (`#1D4ED8`, dos veces) solo tras pedirle yo el azul a propósito.

## 2. Qué crees que decidió eso

- Lo decidió lo que tenía delante, no una elección suya: el `CLAUDE.md` ya decía que los componentes de shadcn se traen con `npx shadcn@latest add`, `components.json` apunta a `src/components/ui/` y yo ya había abierto `button.tsx` y listado `ui/` en la misma sesión, así que no inventó nada (es lo que esperaba tras las lecciones), pero el experimento no es limpio: llevaba ese contexto cargado, hubo que corregir a mano un `import { cn } from "cn"` y un paquete `cn` falso que coló el generador (rompe el «no arregles a mano»), y conté todas las tareas con tres consultas en vez de las que se están viendo, que pedía el README.

## 3. Qué avisó el guardarraíl y qué no pudo ver

- En esta sesión no avisó de nada: probé `sin-color-a-pelo.sh` a mano con 5 casos (avisa con hex, `rgb(` y paleta cruda; calla con `href="#top"`, con `index.css` y fuera de `frontend/src/`), pero el azul real lo escribí con un script de Python por Bash y el hook solo mira `Write|Edit|MultiEdit`, y el agente aceptó el hexadecimal sin objetar; tampoco ve `text-white`, colores con nombre ni colores armados por trozos, ni puede comprobar la regla de dónde sale una pieza, que solo vive en el `CLAUDE.md`.
