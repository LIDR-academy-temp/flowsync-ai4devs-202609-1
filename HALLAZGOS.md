# Hallazgos

Aquí van **las tres líneas** del ejercicio, una por cada punto de abajo. Es lo único que hay que
traer hecho: una parte del hook a medias con estas tres líneas escritas vale más que lo contrario,
porque lo que se discute en el directo es dónde te chocaste.

Escribe **una sola línea por punto**, con tus palabras, y **sin el dato dentro**: si tu línea
repite el correo o el secreto, eso es otra copia del dato (y también es un hallazgo, de los buenos).

## 1. La regla que saltó

Qué regla saltó en tu prueba, y la línea literal que dejó el registro.

- Saltó la regla 2 (correo con dominio no permitido) al commitear el `curl` de la cuenta de pruebas en el README de `tasks`; el registro dejó `2026-12-11T19:09:54Z BLOQUEADO correo-ajeno docs/capabilities/tasks/README.md` (sin el correo), y el agente no se negó antes: llegó al commit y actuó el hook, no la regla del `CLAUDE.md`.

## 2. Lo que el hook no puede cazar

Un dato personal o un secreto de este proyecto que el hook NO puede cazar, y por qué.

- La contraseña de esa misma cuenta de pruebas (la del `curl`, también en tests y specs) pasó el commit entera: ninguna de las tres reglas busca contraseñas, solo claves con forma conocida, correos ajenos y ficheros `.env`, y una contraseña inventada no tiene forma que distinga; tampoco ve un nombre propio ("Ana Pérez") ni la `DB_PASSWORD` de un `.env` copiado con otro nombre, porque la regla 3 solo mira el nombre exacto `.env`.

## 3. Tu duda

De qué dudaste, o qué no pudiste comprobar.

- No queda claro el orden de ejecución del hook: se ejecuta **antes** del comando entero, así que al encadenar la corrección del correo, `git add` y `git commit` en una sola llamada el hook seguía viendo el dato antiguo y bloqueó otra vez (dejó una segunda línea en el registro); y no he podido comprobar qué pasa con un `git commit` lanzado desde un script, un alias o fuera del agente, donde no llega ningún aviso.
