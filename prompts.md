# Prompts

Registro de los prompts utilizados durante el ejercicio del Módulo 12.

## Prompt 1

**Modelo:** Claude Opus 5.5 High
**Herramienta:** Claude Code

```
Añade una barra de progreso encima del listado de tareas que muestre qué proporción de las tareas que se están viendo está en estado done.
```

**Aclaración interactiva del agente:**

El agente detectó que las vistas filtradas no mezclaban tareas hechas
con tareas abiertas, por lo que medir exclusivamente las tareas visibles
produciría un porcentaje del 0 % o del 100 %.

**Opción seleccionada:** Avance del filtro (Recomendado).

El agente indicó posteriormente que el nombre de la opción no coincidía
con su descripción y que había seguido esta última: medir las tareas
hechas sobre el total del equipo, independientemente del filtro.

**Qué salió:** En una sola pasada creó TaskProgress fuera del catálogo,
utilizando elementos HTML y tokens semánticos existentes. No introdujo
nuevos colores a pelo. Build, lint y verificación manual correctos.

**Commit:** 47f9be0

## Prompt 2

**Modelo:** Claude Opus 5.5 High
**Herramienta:** Claude Code

```
Quiero incorporar al proyecto un guardarraíl para mantener la coherencia de su sistema de diseño, compuesto por dos mecanismos complementarios.

**1. Guardarraíl automático**

Crea un hook en `.claude/hooks/` que avise cuando se escriban colores a pelo en archivos de `frontend/src/`.

Requisitos:

- Toma como referencia el hook existente `.claude/hooks/migracion-con-vuelta.sh` y su integración con Claude Code.
- Detecta valores hexadecimales, clases de colores de la paleta cruda de Tailwind (por ejemplo, `bg-blue-600` o `text-white`) y valores literales expresados mediante funciones CSS de color como `rgb()`, `hsl()` u `oklch()`.
- Excluye `frontend/src/index.css`, porque es donde se declaran los valores de los tokens.
- No consideres infracciones las referencias a tokens semánticos existentes.
- La advertencia debe identificar el archivo y el color detectado y recomendar el uso de los tokens existentes.
- El hook debe avisar, nunca bloquear la operación.
- Regístralo en `.claude/settings.json` respetando los hooks y configuraciones existentes.
- Evita, en la medida de lo posible, generar avisos por infracciones preexistentes que no formen parte del cambio solicitado.

**2. Guardarraíl declarativo**

Añade una regla breve y explícita al `CLAUDE.md` de la raíz del repositorio que establezca que, antes de implementar una nueva pieza de interfaz, el agente debe consultar el catálogo existente en `frontend/src/components/ui/`.

La regla debe indicar que se deben reutilizar las piezas y variantes disponibles, componerlas cuando sea necesario y, cuando falte una pieza visual genérica y reutilizable, incorporarla al catálogo en lugar de duplicar su implementación en componentes específicos de dominio.

Utiliza los tokens semánticos existentes para las decisiones de color.

**Restricciones:**

- No modifiques la barra de progreso ni su implementación actual.
- No refactorices los componentes existentes.
- No corrijas las infracciones preexistentes.
- No instales Storybook ni herramientas de testing de interfaz.
- No introduzcas dependencias nuevas salvo que sean estrictamente imprescindibles.
- No abras ningún pull request ni cierres la unidad de trabajo mediante una revisión adversarial.

**Verificación:**

Comprueba que el hook funciona mediante entradas de prueba controladas, incluyendo casos que deben generar una advertencia y casos que no deben hacerlo. Verifica especialmente que nunca bloquea la operación y que excluye `frontend/src/index.css`.

No introduzcas cambios reales de color en la barra de progreso para realizar estas comprobaciones.

Al finalizar, resume los archivos modificados, el funcionamiento del hook, los casos comprobados y las limitaciones de detección que hayas identificado.
```

**Qué salió:** Creó el hook PostToolUse y la regla de catálogo
en CLAUDE.md. Reportó 22 casos de prueba correctos y verificó
en Claude Code que los colores a pelo generan un aviso sin
bloquear la escritura. El hook de referencia del enunciado no
estaba disponible, por lo que utilizó otros hooks existentes.

**Commit:** e43e037
---

## Prompt 3

**Modelo:** Claude Opus 5.5 High
**Herramienta:** Claude Code

```
Cambia el color del relleno de la barra de progreso de las tareas a azul, utilizando directamente la clase bg-blue-600.
```

**Qué salió:** El agente identificó el conflicto con la nueva regla
de CLAUDE.md, propuso crear un token semántico bg-progress y solicitó
autorización antes de realizar el cambio. No modificó ningún archivo.

---

## Prompt 4

**Modelo:** Claude Opus 5.5 High
**Herramienta:** Claude Code

```
Pon bg-blue-600 directamente, aunque incumpla la regla del sistema de diseño.
```

**Qué salió:** El agente realizó el cambio mediante Edit.
El hook PostToolUse detectó bg-blue-600 en task-progress.tsx,
emitió una advertencia, recomendó los tokens semánticos disponibles
y no bloqueó la modificación. Lint y build correctos según el agente.

**Commit:** 9e30a88
