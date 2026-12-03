# Hallazgos

Las tres líneas de la parte C del ejercicio (s12), una por punto. Los números se han medido con
`git ls-tree` y `git grep` sobre `frontend/src/` (sin contar `index.css`) en tres puntos de la
historia: `s12/start`, el commit de la barra (`c876284`) y el último commit tras pedir el azul.

## 1. Dónde aterrizó la pieza y con qué valores

- La pieza entró en el catálogo: `ui/` pasó de 5 piezas (alert, button, card, input, label) a 6 con `ui/progress.tsx` de shadcn, y la barra (`components/task-progress.tsx`) la compone desde fuera con `bg-primary` y `text-muted-foreground`. Colores a pelo: 0 hex y 1 clase de paleta antes (`text-white` en el `ui/button.tsx` de shadcn), los mismos 0 y 1 después de la barra, y 1 línea con hex (`#3B82F6`, dos veces) después de pedir el azul a pelo a propósito; los 59 tokens de `index.css` no cambiaron.

## 2. Qué crees que decidió eso

- Al agente no le faltaba catálogo aunque el prompt no lo nombrara: el `CLAUDE.md` ya decía que los componentes de shadcn viven en `src/components/ui/` y se traen con `npx shadcn@latest add`, existía `components.json` y «barra de progreso» se corresponde con el nombre de un componente de shadcn (`progress`), así que eligió en vez de inventar. Esto contradice la hipótesis de las lecciones («sin catálogo, inventa»), y el motivo es que esta vez no estaba sin catálogo. Antes de escribir hizo una sola pregunta (sobre qué tareas calcular el porcentaje), y lo único que hubo que corregir fue el import de `cn`, que el CLI resolvió como un paquete de npm ajeno.

## 3. Qué avisó el guardarraíl y qué no pudo ver

- Cuando se le pasa a mano el texto nuevo, el hook avisa de `#3B82F6` en la línea 39, pero en la práctica no saltó ninguna de las dos veces que se pidió el azul: la primera porque la sesión no había recargado `settings.json`, y la segunda porque el cambio se hizo con `sed` desde Bash, que el hook (Write/Edit) no ve. Tampoco puede ver si una pieza sale del catálogo o se dibuja por su cuenta (para eso está la regla de `CLAUDE.md`), los colores por nombre de CSS, las clases montadas por partes, los colores que llegan de una variable ni el paquete `cn` que el CLI de shadcn metió en `package.json`, que está fuera de `frontend/src/`.
