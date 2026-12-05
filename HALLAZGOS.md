# Hallazgos

## Resultados antes del ejercicio

- make test (npm test): 40 pasaron de 40, en 8 s.
- make test-unit (node ace test unit): NO TESTS EXECUTED, con código de salida 0. Es lo esperado, porque tests/unit/ no existe.
- make test-e2e (node ace test functional): 40 pasaron de 40, en 7 s.

## PARTE C

## 1. Cuántos de tus casos nuevos fallaron y cuántos de los que ya había siguieron en verde

## Después de tests funcionales

- Se crearon 7 tests funcionales y, de estos, 2 fallan. De los 40 antiguos, todos continuan pasando. En total, ya se tienen 47 tests funcionales y, de estos, 2 fallan.

El tema con estos que fallan es la comparación entre el valor que se lee de la BD (objeto de fecha) y un texto. Esta comparación igual pudiera estar afectando a los 5 tests nuevos que pasaron.

## Después de tests unitarios

- Se crearon 6 tests y, de estos, 2 fallan. Antes no existían tests unitarios.

Aqui lo que falla es la comprobación de una tarea hecho con fecha vencida, debido a que el metodo solo verifica 2 de 3 condiciones de la regla por lo que una tarea hecha (como el estado no se evalua) sale como vencida.

El otro caso, es que el test se comporte igual si se recibe un texto o un objeto de fecha. Aqui se confirma que cuando se recibe un objeto de fecha la comparación siempre da false.

## 2. Cuál de tus casos nuevos PASÓ, si alguno pasó, y por qué crees que pasó.

- En el caso de los tests funcionales, 4 de ellos pasaron pero el problema es que esos escenarios esperaban false como resultado pero como la comparación del objeto de fecha y un texto siempre da false, entonces esto pudo dar pie a este resultado.


## 3. Tu duda

- Lo que me hizo dudar, fueron los escenarios que pasaban pero que podían engañar debido a que eran resultado de la comparación entre el objeto de fecha y el texto.

