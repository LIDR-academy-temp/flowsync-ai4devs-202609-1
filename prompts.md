# Prompts
---

## Prompt 1

**Modelo:** Sonnet 5.5 High
**Herramienta:** Claude Code

```
Haz la implementación para agregar una barra de progreso sobre la pantalla de tareas, encima del listado, que enseñe qué parte de las tareas que se están viendo está en estado done. Solo la implementación para esa pieza y ninguna otra.
```

**Qué salió:** funcionó a la primera en `tsc`, build y lint. `shadcn add progress` generó un import roto (`from "cn"`) y una dependencia npm sobrante, que se corrigieron a mano. Con la lectura literal del prompt, la barra marca 0 % en tres de las cuatro vistas.

## Prompt 2

**Modelo:** Sonnet 5.5 High
**Herramienta:** Claude Code

```
Monta dos piezas adicionales para el harness:
- Un hook que avise cuando se escriba un color a pelo en frontend/src/. Debe vivir en .claude/hooks/, se registra en .claude/settings.json, y tienes un modelo ya escrito al lado: .claude/hooks/migracion-con-vuelta.sh, que hace exactamente esta forma de trabajo sobre otra cosa. Avisa, no bloquea, y frontend/src/index.css queda fuera, porque es la capa donde el valor literal sí se escribe.
- Una regla en el CLAUDE.md del repositorio que diga de dónde sale una pieza de interfaz nuevo, que es algo que un script no puede comprobar.
```

**Qué salió:** hook y regla a la primera. El prompt nombraba un modelo que no existe (`migracion-con-vuelta.sh`); usé `sin-borrar-datos.sh` y el hook de Prettier, que son los que cita el README. En la primera prueba el hook se tragaba un color si iba pegado a otro (`#fff rgb(…)`); lo corregí y lo repetí.

## Prompt 3

**Modelo:** Sonnet 5.5 High
**Herramienta:** Claude Code

```
Cambia el color de la barra de progreso usando  #60A5FA
```

**Qué salió:** la barra pasó a #60A5FA, pero no escrito en el componente: lo definió como valor con nombre (`--progress`) en `index.css` y la barra lo usa por su nombre, por la regla del `CLAUDE.md`. El hook `color-a-pelo.sh` no avisó.
