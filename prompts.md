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

---

## Prompt 1

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code (en modo plan)

```
Antes de nada, léete el repo y devuélveme el estado real del proyecto: qué capabilities ya existen (auth…) y un diagrama rápido del modelo de datos actual (entidades y relaciones, en Mermaid). No propongas cambios todavía; solo quiero el mapa de lo que hay.
```

**Qué salió:** funcionó a la primera. Devolvió que solo existe auth (signup, login, profile, logout), sin tareas ni tests, y un diagrama Mermaid con users → auth_access_tokens.

## Prompt 2

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Actúa como product partner escéptico. Aquí tienes una idea difusa para FlowSync: «Quiero que FlowSync sea una herramienta para que los equipos remotos sepan en qué está trabajando cada uno sin tener que hacer reuniones de sincronización. Algo tipo tareas compartidas pero más en tiempo real y menos rollo que Jira.» Antes de proponer nada, hazme las 5 preguntas que más reducirían la incertidumbre sobre el problema, los usuarios y el alcance. No asumas; pregunta. Ten en cuenta el estado del repo que acabas de mapear (auth; las tareas aún no existen). Una sola ronda: con mis respuestas, continúa sin abrir otra tanda de preguntas. Quédate a nivel de producto: nada de modelo de datos, esquema, estados internos, endpoints ni latencias, eso se decide más adelante.
```

**Qué salió:** hizo 5 preguntas en una sola ronda: qué falla hoy, quién escribe frente a quién mira, qué significa "en qué está trabajando", por qué se mantendría al día, y qué queda fuera y cómo se mide el éxito.

## Prompt 3

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
- Qué duele hoy: la daily de sincronización y el "¿en qué estás?" constante por Slack/chat. Nadie ve el estado del equipo sin interrumpir a alguien.
- Quién cobra el valor: los pares, no un lead. No hay reporte hacia arriba y a un manager le daría igual. Duele a los dos devs que descubren tarde que iban a lo mismo, y al que interrumpe a otro para preguntar.
- Episodio concreto: dos personas del equipo tocaron el mismo módulo la misma semana porque una empezó sin que la otra lo supiera. Dos días perdidos.
- Qué reunión desaparece (respuesta honesta, no la vendas de más): la daily NO desaparece entera. Desaparece la ronda de "¿en qué estás?", que hoy se come la mitad de los 15 minutos. La parte de bloqueos sigue, y este MVP no la resuelve.
- Usuarios / equipo: equipos remotos pequeños, 3–10 personas. Roles planos: en el MVP todos ven y editan lo mismo, sin jerarquía de permisos.
- Primer usuario concreto: equipo de 6 personas de producto SaaS, en 3 husos horarios, que hoy usa un gestor de tareas pesado y una daily de 15 minutos por videollamada. Es un CASO DE ESTUDIO, no un cliente real.
- Fronteras: un espacio único compartido, sin entidad "equipo". Varios equipos separados, o gente en más de uno, queda FUERA del MVP: se anota como supuesto en el PRD, no se construye.
- "Tiempo real" = ver los cambios de estado de las tareas sin refrescar ni preguntar. NO es chat, NO es videollamada, NO es colaboración simultánea sobre el mismo documento.
- Es frescura, no presencia: el estado es de la TAREA, no de la persona. Nada de "quién está conectado ahora" ni indicadores de actividad; eso es vigilancia y lo rechazamos a propósito.
- Forma de la señal: resumen que espera, no aviso que interrumpe. El caso es "llego por la mañana o vuelvo de una reunión y veo qué se ha movido". Sin notificaciones push.
- Qué decisión cambia: no empezar algo que otra persona ya está tocando, y elegir lo siguiente sabiendo qué está libre. Si la única respuesta fuera "sentirse informado", el tiempo real no valdría lo que cuesta.
- De dónde sale el estado: lo teclea la persona que hace la tarea, en segundos. Derivarlo de señales externas (Git/PRs, CI, calendario) está FUERA del MVP: es otro producto, con integraciones y OAuth de terceros.
- Por qué se sostiene: no porque sea más agradable, sino porque son dos clics sobre una lista ya abierta, sin campos obligatorios, sin decidir sprint ni estimación. Y quien lo escribe cobra en el momento: esa misma lista es su cola de trabajo, la mira para decidir qué coge, y de paso deja de recibir interrupciones preguntándole cómo va. Si el beneficio fuera solo para los demás, no lo escribiría.
- Si la información se queda vieja: el producto pierde el sentido, y lo asumo. Es el riesgo #1 a validar, no un detalle. La mitigación es que actualizar cueste dos clics, no obligar a nadie.
- Es donde se hace el trabajo, no donde se cuenta: sustituye al gestor de tareas, no convive con él. FlowSync crea las tareas, no lee las de otro sitio. Convivir exigiría doble actualización, que es como muere esta categoría.
- Renuncia explícita a sprints, estimaciones, épicas, backlog priorizado e informes. Un equipo que necesite eso no es nuestro usuario.
- "Menos rollo que Jira" = crear una tarea y cambiarle el estado en segundos, sin flujos de configuración ni campos obligatorios. Lo mínimo para saber quién está en qué.
- Qué necesita una tarea en el MVP: título, responsable, estado y fecha de vencimiento. La fecha, para ver de un vistazo qué se ha pasado de plazo.
- Cómo se consume la lista: filtrando por estado, para centrarse en lo pendiente.
- Éxito para el usuario: dejar de hacer la ronda de "¿en qué estás?" de la daily porque el estado del equipo se ve de un vistazo.
- Criterio a una semana de uso real: que el equipo cancele esa ronda y nadie pida que vuelva. Si la siguen haciendo igual, no funcionó.
- Cuánto construir: una vertical fina y usable de punta a punta, no el andamiaje amplio de un producto. Prefiero una capability terminada a tres a medias.
```

**Qué salió:** la ficha de hechos, pegada entera. La IA propuso 8 piezas dentro y una tabla de NO-alcance, y señaló tres incoherencias: "veo qué se ha movido" frente a una foto fija, módulo frente a tarea, y "sin campos obligatorios" frente a los cuatro campos que necesita una tarea.

## Prompt 4

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
- Fuera del MVP: notificaciones push, integración con Slack, roles/permisos avanzados, analítica/reporting, comentarios en tareas.
```

**Qué salió:** todo ya estaba en el NO-alcance. Señaló que "permisos avanzados" dejaba abierta la puerta a roles básicos, cuando la ficha dice roles planos.

## Prompt 5

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
-
Estados: tres, fijos y no configurables: pendiente
/
en curso
/
hecho. "En curso" es la señal que el producto existe para transmitir, así que está DENTRO. "Bloqueado" es otra cosa y está FUERA: es la mitad de la daily que declaramos no resuelta. Los nombres exactos del enum en código bajan a la spec de implementación, no al PRD.
-
Obligatoriedad: responsable SÍ (una tarea sin responsable no cumple el propósito); fecha de vencimiento NO (opcional, y sin fecha nunca aparece como vencida). "Sin campos obligatorios" iba contra la configuración tipo Jira, no contra estos dos.
-
Latencia:
5-10
segundos vale. El sync en tiempo real de E3 no entra en este MVP.
-
Tests: sí, el trabajo llega con tests. Darlo por hecho en el alcance.
```

**Qué salió:** aplicó las decisiones y señaló una incoherencia nueva: con el responsable obligatorio, ninguna tarea está "libre", y coger una pendiente es quitársela a alguien.

## Prompt 6

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Con mis respuestas, propón el alcance de un MVP: problema, usuarios, propuesta de valor, alcance (in) y
NO-alcance
(out). Sé agresivo recortando: es un MVP, no el producto final. Justifica cada exclusión.
```

**Qué salió:** recortó de 8 a 7 piezas dentro (sacó la edición del título y de la fecha) y justificó cada exclusión por la hipótesis (H1, H2, H3) que no ayuda a validar.

## Prompt 7

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Consolida lo anterior en un alcance final en 5 bloques (problema, usuarios, propuesta de valor, alcance,
NO-alcance),
listo para ser la base de un PRD. Guarda ese alcance consensuado en
docs/prd/alcance-mvp-jnpinzonv.md,
para que no dependa de la conversación. Todavía no escribas el PRD.
```

**Qué salió:** escribió el fichero con los 5 bloques y una sección de supuestos y riesgos.

## Prompt 8

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
Lee
@docs/prd/alcance-mvp-jnpinzonv.md.
Redacta un PRD de MVP para FlowSync en
docs/prd/flowsync-mvp.md.
Estructura: 1) Problema y contexto, 2) Usuarios y
jobs-to-be-done,
3) Propuesta de valor, 4) Alcance
/
Fuera de alcance, 5) Épicas del MVP: exactamente estas tres y en este orden, E1 «Cuentas y acceso», E2 «Gestión de tareas», E3 «Actividad del equipo» (una línea cada una: nombre + qué agrupa), 6) Requisitos funcionales a nivel producto (numerados,
RF-1…;
el qué debe hacer el sistema, NO endpoints ni tablas ni modelo de datos), 7) Requisitos no funcionales, 8) Restricciones (stack actual: AdonisJS 7 + React 19; auth ya existe), 9) Métricas de éxito. Sé concreto y testable. No incluyas diseño técnico (ER, arquitectura, diagramas C4): esto es producto. No inventes cifras de mercado; si algo es supuesto, márcalo como [SUPUESTO].
```

**Qué salió:** no funcionó como esperaba. Intentó crear `docs/prd/flowsync-mvp.md`, el nombre que traía el prompt, y rechacé la escritura.

## Prompt 9

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
el dpcumento es @docs/prd/alcance-mvp-jnpinzonv.md.
```

**Qué salió:** escribió el PRD de 9 secciones sobre `alcance-mvp-jnpinzonv.md` y conservó el alcance dentro de la sección 4. Avisó de que el fichero ya no tenía la forma que pide el ejercicio.

## Prompt 10

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
De tus hallazgos acepto uno y el resto van a puntos abiertos.Acepto el que sea una CONTRADICCIÓN INTERNA del documento: donde el PRD se pide a sí mismo algo que él mismo prohíbe, o promete algo que su propio alcance impide cumplir. Eso es un fallo mío, no una opinión discutible, y se arregla en un párrafo. Aplícalo, y resuélvelo por el lado honesto: si algo no se puede medir o no se puede cumplir, se declara así, sin maquillarlo ni inventarle una mitigación de adorno.Los que sean decisiones de producto —qué se ve, en qué orden, con qué lente, cuánto de algo— no se deciden en treinta segundos delante de una clase. Pásalos a la sección de puntos abiertos, cada uno con tu argumento resumido y con lo que haría falta para decidirlo.Los que tú mismo marcas como subsanables durante la construcción, a puntos abiertos también.Dos cosas NO se tocan, aunque las hayas cuestionado bien: la fecha de vencimiento y el filtrado por estado se quedan DENTRO del alcance y bajo la épica E2. Si algún hallazgo tuyo los ataca, va a puntos abiertos, nunca al
NO-alcance.
Actualiza
docs/prd/flowsync-mvp-jnpinzonv.md
con eso y nada más. No reescribas secciones que ningún hallazgo toque.
```

**Qué salió:** tuve que corregir el rumbo. El prompt daba por hecha una revisión previa con hallazgos que en esta sesión nunca se pidió, y nombraba un fichero que no existía. La IA hizo la revisión en ese momento y me preguntó dónde aplicar los cambios; elegí `alcance-mvp-jnpinzonv.md`. La contradicción aceptada fue que RNF-7 prometía tests automatizados de requisitos de pantalla que el frontend, sin herramienta de tests, no permite. Lo demás pasó a una sección 10 de puntos abiertos.

## Prompt 11

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
git add docs/
```

**Qué salió:** no funcionó. Lo escribí como prompt en vez de como comando con `!`, la IA intentó ejecutarlo y rechacé la ejecución.

## Prompt 12

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
git add /docs
```

**Qué salió:** no funcionó. La IA no lo ejecutó y me avisó de que `/docs` apunta a la raíz del disco, no a la carpeta del repo. Al final hice `! git add docs/` yo mismo.

## Prompt 13

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code (skill `/commit`)

```
/commit
```

**Qué salió:** falló porque git no tenía configurada mi identidad de autor.

## Prompt 14

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
ya configuré la identidad, haz el commit
```

**Qué salió:** commit `docs(prd): PRD del MVP de FlowSync con alcance y puntos abiertos`.

## Prompt 15

**Modelo:** Claude Opus 5.5
**Herramienta:** Claude Code

```
rellena prompts.md con los prompts de esta sesión
```

**Qué salió:** este fichero.
