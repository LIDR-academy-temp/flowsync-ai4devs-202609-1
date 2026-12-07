# Prompts

---

## Prompt 1
**Modelo:** Sonnet 5.5 High
**Herramienta:** Claude Code

```
Crea los tests para el requisito «Cuándo una tarea está vencida» de openspec/specs/tasks/spec.md., que hoy no tiene ninguno.  Sus Scenarios son el enunciado y contrato, así que no tienes que inventarte mas casos. 
Escribe un archivo de tests funcionales que ejerza los escenarios entrando por HTTP, el protocolo por el que entra un cliente de la API que consume este backend. Uno por Scenario.
Tienes que cumplir con cinco restricciones sin saltarte ninguna:
-No toques ni una línea fuera de backend/tests/. Ni el modelo, ni el transformer, ni el controlador. Es indispensable que unicamente escribas los test sin realizar implementación.
-Los tests comprueban lo que sale en la respuesta, no lo que devuelve un método interno. El campo se llama isOverdue y viaja en el cuerpo.
-El día de referencia se le pasa a la petición. Nada de la fecha de hoy ni de ningún reloj de sistema.
-Sigue la forma de aislamiento que ya usan los tests de backend/tests/functional/, sin inventar otra.
-No des por hecho ningún identificador: usa el que te devuelva la creación.
```

**Qué salió:** escribió `backend/tests/functional/tasks/overdue.spec.ts` (7 tests, uno por Scenario) sin tocar nada fuera de `backend/tests/`; 3 pasan y 4 fallan.

## Prompt 2
**Modelo:** Sonnet 5.5 High
**Herramienta:** Claude Code

```
Toma la regla en isOverdueOn que esta en backend/app/models/task.ts y crea backend/tests/unit/ y escribe ahí sus bordes, sin servidor y sin base de datos:
- La fecha anterior al día de referencia, y la tarea sin hacer.
- La fecha exactamente igual al día de referencia.
- La fecha posterior.
- Sin fecha.
- La tarea ya hecha, con la fecha ya pasada.
Y añade un caso más que no sale de la spec: que la regla se comporte igual ya sea que reciba la fecha como texto o como objeto de fecha. Este caso no lo pide ningún requisito de producto, sale de analizar cómo puede llegar el dato de verdad.
Continua sin tocar implementación, unicamente debes escribir los tests.
```

**Qué salió:** creó `backend/tests/unit/tasks/is_overdue.spec.ts` (6 tests, sin servidor ni base de datos); 4 pasan y 2 fallan (tarea `done` con fecha pasada, y fecha como objeto `Date`).
