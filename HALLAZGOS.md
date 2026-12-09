# Hallazgos

## 1. Dónde aterrizó la pieza y con qué valores

**Salió del catálogo.** El agente trajo `progress` de shadcn a `components/ui/` (de 5 piezas a 6) y la compuso fuera, en `components/task-progress.tsx`, con el color con nombre `destructive`. Colores a pelo: **0 antes, 0 después de la pieza y 1 tras pedir el azul** (`#1D4ED8`, escrito dos veces en la misma línea). No cuento un `text-white` que ya traía el botón de shadcn. Los valores con nombre de `index.css` siguen siendo 59.

## 2. Qué creo que decidió eso

**Lo decidió lo que el agente leyó antes de escribir, no que se lo pidiera yo.** Mi prompt solo decía «una pieza de interfaz […] de color rojo», pero el `CLAUDE.md` ya contaba dónde están las piezas, que se traen con `npx shadcn add` y que los colores viven en `index.css`. La lección predice que un agente sin catálogo inventa; este lo tenía nombrado y no inventó. **Pero la medida está contaminada:** también leyó el `README.md` entero, con este ejercicio y lo que se iba a medir. De ahí sacó incluso que la pieza era una barra de progreso, así que no puedo separar cuánto pesó cada cosa.

## 3. Qué avisó el guardarraíl y qué no pudo ver

**Avisó del azul** («Color a pelo en […]/task-progress.tsx: #1D4ED8») y dejó guardar el cambio. **No pudo ver lo peor de la barra roja:** usaba `destructive`, que significa error, solo porque es rojo; tenía nombre, así que habría pasado sin aviso. Tampoco ve si la pieza ya existía, ni lo que se escribe desde la terminal, que es por donde entró `progress.tsx`. Y avisar no es impedir: el azul está en el commit. Además, en mi WSL falta `jq`, y sin él el hook se calla sin decir que no funciona.
