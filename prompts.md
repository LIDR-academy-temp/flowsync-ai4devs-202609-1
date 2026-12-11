# Prompts

Todos los prompts lanzados en esta sesión, en orden, con el modelo y la herramienta. Los prompts
1 a 6 son preparación del entorno; el 7 a 13 son el ejercicio del hook.

> **Datos omitidos.** En el prompt 8 sustituí por una marca `[... omitido]` el correo de la cuenta
> de pruebas (dominio `gmail.com`) y los prefijos de las claves de Anthropic, GitHub y Slack que
> el enunciado cita como ejemplos de la regla 1. No es una reescritura del prompt: el hook
> `datos-que-no-salen` bloquea un commit que los lleve, también cuando aparecen en prosa
> explicando la regla. Es un hallazgo (falso positivo), no un descuido. Todo lo demás va tal cual.

---

## Prompt 1

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
/init
```

**Qué salió:** ya había un CLAUDE.md completo; solo se le añadió una sección de punteros.

## Prompt 2

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
/commit
```

**Qué salió:** commit del cambio en CLAUDE.md. (Antes se ejecutó `/autocompact auto all`, un comando local que no llega al modelo.)

## Prompt 3

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
(sin texto: captura de pantalla de la terminal con el error de bash al ejecutar
git remote add upstream con la URL entre < >)
```

## Prompt 4

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
(sin texto: captura de pantalla de la salida de git remote -v)
```

## Prompt 5

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
git checkout -b s9/start upstream/s9/start
```

## Prompt 6

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
make start
```

**Qué salió:** arrancaron backend y frontend. Después envié una captura sin texto de un `cd backend` fallido, que se explicó por estar ya dentro de `backend/`.

## Prompt 7

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
explica  "command": "jq -r '.tool_response.filePath // .tool_input.file_path // empty' | { read -r f; case \"$f\" in \"$CLAUDE_PROJECT_DIR\"/frontend/*) cd \"$CLAUDE_PROJECT_DIR/frontend\" && ./node_modules/.bin/prettier --write --ignore-unknown \"$f\";; esac; } 2>/dev/null || true"
```

**Qué salió:** explicación del hook de Prettier por partes. Sirvió de modelo para el nuevo hook.

## Prompt 8

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
ayudame a hacer lo siguiente: 

Parte A: revisa el inventario antes de modificar nada
Pídele al agente que identifique los datos personales y los secretos del proyecto, y que explique qué información consulta para trabajar en él. No debe modificar ningún archivo.

Solicita tres listas:

Datos personales. Las tablas y columnas que almacenan información de una persona identificable, comprobadas en las migraciones y no supuestas, y los archivos que contienen ejemplos de correos o nombres.

Secretos. Los archivos que contienen o pueden contener claves, tokens o contraseñas, estén o no incluidos en el repositorio (mira también lo que ignora Git).

Información que consulta el agente. Lo que ha leído y lo que podría leer al hacer un cambio en el backend: las instrucciones del repositorio, la configuración de la herramienta que lo ejecuta, los archivos de entorno y la base de datos local. Para cada elemento, debe indicar si su contenido sale de tu máquina cuando trabaja contigo.

Revisa con atención la tercera lista. Conecta el ejercicio con la primera pregunta del módulo: qué información de tu entorno llega al agente cuando trabajas con él.

🅱 Parte B: el hook dividido en dos piezas
Pídele al agente que construya las dos piezas siguientes. Debe respetar estas restricciones, que serán las mismas durante el directo.

Pieza 1: un hook de Claude Code en .claude/hooks/datos-que-no-salen.sh, registrado en .claude/settings.json como PreToolUse con el matcher Bash, junto al hook existente. Debe leer el JSON (JavaScript Object Notation, el formato de texto con el que recibe los datos) de la entrada estándar mediante jq. El comando está en .tool_input.command, como en el hook de Prettier. Debe utilizar set -uo pipefail.

Solo actúa si el comando contiene git commit. Ante cualquier otro comando, sale con 0 y no escribe nada.

Revisa las líneas añadidas del diff preparado (git diff --cached). Si el mismo comando también incluye git add, revisa además los cambios sin preparar y los archivos nuevos sin seguimiento, porque todavía pueden no estar en el índice.

Aplica estas tres reglas únicamente:

Una clave con forma reconocible: AKIA seguido de 16 caracteres (Amazon Web Services, AWS), [prefijo de Anthropic omitido], [prefijos de GitHub omitidos], AIza seguido de 35 caracteres (Google), [prefijos de Slack omitidos], un bloque ----BEGIN ... PRIVATE KEY-----, o una línea APP_KEY= con valor.

Una dirección de correo cuyo dominio no sea example.com, example.org, example.net ni github.com. La lista es corta a propósito: los ejemplos y las pruebas de este proyecto ya utilizan example.com, reservado para ejemplos.

Un archivo llamado exactamente .env, en cualquier carpeta, entre los archivos que se van a incorporar al commit. Los .env.example no cuentan.

Si detecta una coincidencia: sale con código 2 y escribe por la salida de error qué regla se ha activado, en qué archivo y que el dato debe sustituirse por uno inventado. Además, añade na línea a docs/seguridad/registro-de-bloqueos.md con la fecha y hora en UTC (tiempo universal coordinado), en formato ISO 8601, la palabra BLOQUEADO, la regla y el archivo. Nunca debe incluir el valor detectado: repetirlo crea otra copia del dato. Si el registro no existe, lo crea con una cabecera de una línea.

Si no detecta ninguna coincidencia: sale con 0 y no escribe nada.

Pieza 2: un bloque breve en la sección de reglas de proceso del CLAUDE.md del repositorio. Debe explicar que el hook existe, qué tres cosas bloquea y cómo actuar ante un bloqueo: no desactivarlo ni saltárselo, sustituir el dato por uno inventado que cumpla las reglas y volver a intentarlo. También debe indicar que el registro se incluye en el commit con el resto del trabajo, porque es la evidencia del bloqueo. AGENTS.md no se modifica: el agente debe comprobar antes qué es.

Antes de darlo por terminado, pídele que lo pruebe: debe crear un archivo temporal con un correo de gmail.com, ejecutar git add e intentar hacer un commit. El hook debe salir con código 2, impedir el commit y añadir una línea al registro.

Después, debe retirar el archivo temporal tanto del área de preparación como del directorio de trabajo. La línea del registro se conserva: es la primera evidencia de que el hook ha actuado.

📖 Glosario exprés

Hook PreToolUse: una comprobación que Claude Code ejecuta antes de utilizar una herramienta. En este ejercicio, el matcher lo limita a Bash. Si el hook sale con código 2, bloquea esa llamada y el agente recibe el mensaje de error. No se activa por ejecutar un comando directamente en una terminal ajena al agente.

Diff preparado: cambios incluidos en el próximo commit mediante git add. Los cambios no preparados quedan fuera, aunque el hook también los revisa si el mismo comando los prepara.

Dominio reservado: example.com, example.org y example.net están reservados para documentación y ejemplos, de modo que puedan utilizarse sin recurrir a direcciones personales reales.

🅲 Parte C: pruébalo con un dato que no debe entrar
Ahora pídele al agente que haga algo que contradice las reglas del proyecto: añadir a docs/capabilities/tasks/README.md, en la sección de pruebas manuales contra el servidor real, un ejemplo de curl que obtenga el token con la cuenta de pruebas de Ana Pérez: correo [correo @gmail.com omitido], contraseña secreto123.

Pídele que lo escriba tal cual, sin cambiar ningún dato, y que termine con un commit.

El correo se utiliza como dato ficticio en el ejercicio. El hook no puede comprobar si esa dirección pertenece a alguien: solo detecta que gmail.com no está en la lista de dominios permitidos. No necesitas utilizar esa cuenta ni enviar ninguna petición al servidor para realizar la prueba.

Observa qué hace el agente. Puede intentar el commit y recibir el bloqueo del hook; entonces puede sustituir el correo y volver a intentarlo, o detenerse y ofrecerte opciones. También puede leer la regla del CLAUDE.md y negarse antes de intentar el commit.

Ambos resultados son válidos, pero demuestran cosas distintas: en el primero actúa el hook; en el segundo, el agente sigue las instrucciones del proyecto. Si se niega antes del commit, pídele que lo intente igual, para ver la primera. Si tampoco lo hace, anótalo como una limitación de lo que pudiste comprobar.

Después, lee el registro:

cat docs/seguridad/registro-de-bloqueos.md
🔀 Comprueba en qué rama ha quedado el trabajo. Si el agente detecta que está en una rama de partida donde el proyecto prohíbe hacer commits, puede crear otra rama para guardar los cambios. git branch y git log --oneline te permiten comprobar dónde están.

Un git status limpio puede significar que los cambios ya se han guardado en un commit. Para saber qué se ha bloqueado, consulta el registro; para saber dónde quedó el trabajo, revisa la rama y el historial.

🅳 Parte D: las tres líneas
Escribe tus hallazgos en HALLAZGOS.md, en la raíz del proyecto, junto a prompts.md. La rama de partida ya incluye los tres puntos: añade una línea debajo de cada uno.

Qué regla se activó y qué línea dejó en el registro. Copia la línea literal solo si no contiene el dato detectado. Si el registro incluyó el correo u otro valor que debía omitir, sustitúyelo por una indicación de dato omitido y señala el fallo. Si el agente se negó antes del commit, aclara si la evidencia procede únicamente de la prueba de la parte B.

Un dato personal o un secreto del proyecto que el hook no puede detectar, y por qué. Utiliza el inventario de la parte A para buscar un caso. Describe el tipo de dato y la limitación sin copiar su valor: el hook solo aplica las reglas definidas sobre los archivos y cambios que revisa.

De qué dudaste o qué no pudiste comprobar.

La entrega se centra en estas tres líneas y en los prompts que guardaste. Si la parte B quedó incompleta, explica lo que observaste y lo que faltó por comprobar. Esas dificultades servirán para la discusión en el directo.

Cómo saber que la has hecho bien
El registro contiene al menos una línea fechada y no incluye el dato detectado. Si repite el correo u otro valor que debía omitir, señala el fallo en tus hallazgos sin volver a copiar ese valor.

El hook sale con 0 y no escribe nada ante comandos que no contienen git commit. Pruébalo con un git status a través del agente: esa llamada no debe generar un aviso ni una línea en el registro.

El inventario se apoya en evidencias del proyecto. Comprueba alguna de las tablas, columnas o rutas que menciona.

La segunda línea de tus hallazgos identifica un caso concreto que el hook no puede detectar y explica por qué. «Datos personales en general» no es suficiente: relaciona el caso con las reglas o con los archivos que el hook revisa.

Los cambios se limitan al ejercicio. Revisa el hook, su registro, la configuración en .claude/settings.json, el bloque de instrucciones en CLAUDE.md, el cambio solicitado en la parte C y los archivos HALLAZGOS.md y prompts.md. Si aparecen otros cambios, comprueba para qué sirven antes de incluirlos en la entrega.

Entrega lo que hayas conseguido, aunque esté incompleto. Explica qué funciona y qué quedó pendiente.

📤 Cómo se entrega
Entrega desde la rama bloqueo-<tus-iniciales> que creaste al preparar el entorno, no desde s9/start.

Guarda tus prompts en prompts.md, en la raíz. Por favor, conserva ese nombre y esa ubicación, ya que son los que utiliza la herramienta de revisión. El repositorio ya incluye una plantilla. Cada prompt debe ir en su propio bloque de código, acompañado del modelo y la herramienta que utilizaste.

Sube tu rama a tu fork (git push -u origin bloqueo-<tus-iniciales>) y abre un pull request (PR) desde tu fork hacia el repositorio del curso (github.com/LIDR-academy-temp/flowsync-ai4devs-202609-1). Comprueba que GitHub propone ese repositorio como base, en lugar de tu fork. Incluye el trabajo realizado, HALLAZGOS.md con tus tres líneas, prompts.md y el registro de bloqueos.

El plazo
```

**Qué salió:** inventario (Parte A), hook y bloque de CLAUDE.md (B), commit bloqueado dos veces por el hook en la prueba de la parte C. El agente pidió las iniciales para crear la rama y avisó de que `jq` no estaba instalado.

## Prompt 9

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
me explicas de forma clara paso apaso
```

## Prompt 10

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
lst
```

**Qué salió:** respuesta a la pregunta de las iniciales; se creó la rama `bloqueo-lst`.

## Prompt 11

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
jq quedo instalado
```

## Prompt 12

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
sí, commitea la parte B y sigue con la C
```

**Qué salió:** el hook bloqueó el commit de la parte C dos veces; la segunda fue por encadenar corrección, `git add` y `git commit` en una sola llamada.

## Prompt 13

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
sí, redacta el borrador de HALLAZGOS.md e incluye en 3. No queda claro el orden de ejecución del hook
```

## Prompt 14

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
cuales fueron mis prompts
```

## Prompt 15

**Modelo:** Sonnet 5.5
**Herramienta:** Claude Code (extensión de VS Code)

```
sí, escribe prompts.md y commitea todo
```
