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

Solo se recogen los prompts de esta sesión de Claude Code; los de sesiones anteriores no están aquí.

---

## Prompt 1

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
Ejecuta la comprobación de tipos ((cd backend && npm run typecheck)) y anota si pasa o falla. Las dos respuestas son normales, y las dos enseñan algo.

Compara el archivo de tipos generado (backend/database/schema.ts) con el de la rama de partida. El diff puede mostrar declaraciones cambiadas o salir vacío, y las dos salidas son normales. Si hay cambios, indica qué declaraciones cambiaron de tipo y anota, para cada una, el tipo anterior y el nuevo. Si el diff está vacío, busca qué fija esos tipos al cambiar de motor: vacío no significa que no haya cambiado nada, sino que lo que cambió no está en lo que el proyecto declara.

Busca cómo decide el proyecto si una tarea está vencida. Lee el comentario que explica por qué funciona esa comparación y contrástalo con lo que encontraste en el paso anterior. Indica si sigue siendo válido y compruébalo con una tarea que ya debería estar vencida, no solo leyendo el código.

Parte C: las tres líneas
Escribe tus hallazgos en HALLAZGOS.md, en la raíz del proyecto. La rama de partida ya incluye los tres puntos. Añade una línea debajo de cada uno.

Cuántas filas cambian de valor con el cambio de esquema, medido con una consulta, y en qué rama del árbol de reversibilidad cae el cambio. Si tu migración no modifica datos, indícalo.

Qué caso quedó fuera de la batería de pruebas. Si no encontraste ninguno, explica qué buscaste y dónde.

De qué dudaste o qué no pudiste comprobar.
```

**Qué salió:** funcionó; typecheck limpio, y la API en vivo devolvió `isOverdue:false` para una tarea vencida.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
commitea HALLAZGOS.md
```

**Qué salió:** funcionó; el archivo estaba ya en `docs/HALLAZGOS.md` y el commit recogió las dos rutas.

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
Entrega desde la rama motor-lst que cree a partir de s10/start.

Guarda tus prompts en prompts.md, en la raíz del repositorio. Usa la plantilla de la rama de partida y conserva el nombre y la ubicación del archivo que lee la herramienta de revisión.

Pon cada prompt en su propio bloque de código, con el modelo y la herramienta que usaste. Así se distingue dónde empieza y termina cada uno.

Sube tu rama a tu fork (git push -u origin motor-lst) y abre el pull request desde tu fork hacia el repositorio del curso (github.com/LIDR-academy-temp/flowsync-ai4devs-202609-1). Comprueba que GitHub propone ese repositorio como base e incluye HALLAZGOS.md y prompts.md en la entrega.
```

**Qué salió:** no avanzó: la rama `motor-lst` no existía y el remoto `fork` apuntaba a un repositorio inexistente. Lo cancelé.

## Prompt 4

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
cancela mi prompt anteiror prosigue con Trabaja en la rama tests-lst que creaste al dejar el entorno listo, y no en s11/start.

Guarda tus prompts en prompts.md, en la raíz. Ese nombre y esa ubicación no son negociables: es lo que lee la herramienta que revisa las entregas. El repositorio ya lo trae con su plantilla puesta. Cada prompt va en su propio bloque de código, con el modelo y la herramienta que usaste.

Empuja tu rama a tu fork (git push -u origin tests-lst) y abre el pull request desde tu fork hacia el repositorio del curso (github.com/LIDR-academy/flowsync-ai4devs; comprueba que el repositorio base que te propone GitHub es ese y no tu fork), con HALLAZGOS.md y prompts.md dentro.
```

**Qué salió:** en curso; `origin` es el repo del curso, no el fork, y `LIDR-academy/flowsync-ai4devs` no existe.
