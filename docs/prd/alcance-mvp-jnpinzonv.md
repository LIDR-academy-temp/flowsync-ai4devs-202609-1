# PRD: FlowSync MVP

Documento de producto: describe **qué** debe hacer el producto, no cómo se construye. No incluye modelo de datos, endpoints ni arquitectura; el diseño técnico se decide en la spec de implementación.

Lo que no sale de las respuestas de producto ya decididas va marcado como **[SUPUESTO]**.

---

## 1. Problema y contexto

En un equipo remoto pequeño nadie ve en qué está cada uno sin interrumpir a alguien. Ese coste se paga en tres sitios:

- **La daily.** La mitad de una daily de 15 minutos se va en la ronda de "¿en qué estás?".
- **El chat.** Hay un goteo constante de "¿en qué estás?" y "¿cómo va eso?".
- **El trabajo duplicado.** En el caso de estudio, dos personas tocaron el mismo módulo la misma semana porque una empezó sin que la otra lo supiera, y se perdieron dos días.

**Contexto:** el equipo usa hoy un gestor de tareas pesado que no refleja quién está en qué, porque actualizarlo cuesta demasiado. La información existe, pero solo sale cuando alguien pregunta.

**Lo que este MVP no resuelve, dicho con honestidad:** la daily no desaparece entera. Desaparece la ronda de "¿en qué estás?"; la parte de bloqueos se mantiene.

**Punto de partida del producto:** ya existen las cuentas de usuario (registro, inicio y cierre de sesión, perfil). No existe ningún concepto de tarea ni de equipo. El MVP reutiliza esas cuentas y construye una sola capability nueva: la lista de tareas compartida.

## 2. Usuarios y jobs-to-be-done

**Usuario:** los pares de un equipo remoto de 3 a 10 personas, con roles planos: todos ven y editan lo mismo.

**Primer usuario (caso de estudio, no un cliente real):** un equipo de producto SaaS de 6 personas repartido en 3 husos horarios, con un gestor de tareas pesado y una daily de 15 minutos por videollamada.

**No son usuarios:** los managers ni nadie que necesite reportar hacia arriba. El valor lo cobran los pares.

**Jobs-to-be-done:**

- **JTBD-1.** *Cuando empiezo algo*, quiero dejar a la vista que lo estoy haciendo, *para que nadie lo empiece en paralelo sin saberlo*.
- **JTBD-2.** *Cuando empiezo el día o vuelvo de una reunión*, quiero ver qué está pendiente y quién está en qué, *para elegir lo siguiente sin preguntar a nadie*.
- **JTBD-3.** *Cuando alguien querría preguntarme cómo va lo mío*, quiero que la respuesta ya esté a la vista, *para que no me interrumpan*.

## 3. Propuesta de valor

Una sola lista compartida que es a la vez la cola de trabajo de cada persona y el estado del equipo. Actualizarla cuesta dos clics, y quien la actualiza gana en el momento: decide qué coge y deja de recibir preguntas. **Sustituye al gestor de tareas, no convive con él**, porque convivir obligaría a actualizar dos veces, y así muere esta categoría de herramientas.

**Hipótesis que valida el MVP:**

- **H1.** Si actualizar cuesta dos clics y la lista es donde se trabaja, el estado se mantiene fresco sin obligar a nadie.
- **H2.** Ver quién está en qué y qué está pendiente evita empezar algo que otra persona ya está tocando.
- **H3.** Con eso, la ronda de "¿en qué estás?" de la daily sobra.

## 4. Alcance y fuera de alcance

### Dentro

1. **Lista única compartida.** Toda persona con cuenta ve todas las tareas, cada una con su título, responsable, estado y fecha de vencimiento.
2. **Crear una tarea en segundos.** El título y el responsable son obligatorios; la fecha de vencimiento es opcional.
3. **Cambiar el estado en dos clics como máximo**, desde la propia lista, entre tres estados fijos y no configurables: pendiente, en curso y hecho. "En curso" es la señal que el producto existe para transmitir.
4. **Reasignar el responsable** desde la lista, incluido a uno mismo. Es la forma de coger una tarea pendiente.
5. **Filtrar la lista por estado**, para centrarse en lo pendiente o en lo que está en curso.
6. **Marca de vencida** en las tareas cuya fecha ya ha pasado. Una tarea sin fecha, o en "hecho", nunca aparece como vencida.
7. **La lista se actualiza sola.** Los cambios de los demás se ven en 5 a 10 segundos (10 como máximo), sin recargar a mano.

Todo lo construido llega con tests.

### Fuera, con su porqué

**Lo que contradice la forma de la señal** (un resumen que espera, no un aviso que interrumpe):

- **Notificaciones push o por email.** Vuelven a interrumpir, que es el coste que se quiere quitar. No ayudan a validar H1 ni H3.
- **Integración con Slack.** Si el estado sale al chat, se vuelve a consultar allí y la lista deja de ser donde se trabaja, que es la condición de H1.
- **Sincronización instantánea** (el sync en tiempo real de E3). Para decidir qué coger y no pisar a nadie bastan 5 a 10 segundos. Bajar de ahí no ayuda a validar H2.
- **Un resumen de "qué ha cambiado desde tu última visita".** La foto actual ya responde a las dos decisiones del producto: qué está libre y quién está en qué.

**Lo que es otro producto:**

- **Presencia, "quién está conectado" o indicadores de actividad de personas.** El estado es de la tarea, no de la persona. Es vigilancia y se rechaza a propósito.
- **Derivar el estado de Git, PRs, CI o el calendario.** Exige integraciones y OAuth de terceros. Además, H1 es justo que teclearlo a mano se sostenga, y derivarlo esquivaría la prueba.
- **Importar tareas del gestor actual.** Validaría la migración, no H1. El equipo empieza desde cero.

**La mitad de la daily que no se resuelve:**

- **El estado "bloqueado" o un aviso de "necesito ayuda".** Los bloqueos siguen en la daily. Incluirlos prometería algo que el MVP no cumple y ensuciaría la lectura de H3.
- **Comentarios en tareas.** Convierten la tarea en un chat y desplazan la conversación de bloqueos sin resolverla.

**Lo que es el "rollo de Jira"** (renuncia explícita: un equipo que lo necesite no es nuestro usuario):

- **Sprints, estimaciones, épicas de trabajo, prioridad u orden del backlog, etiquetas.** Ninguno ayuda a saber quién está en qué.
- **Estados o flujos configurables.** El conjunto queda cerrado en tres; configurar es justo la fricción que se quiere evitar.
- **Descripción larga, subtareas, adjuntos.** Cada campo de más encarece actualizar, y de eso depende H1.

**Fronteras del espacio:**

- **Varios equipos o espacios, invitaciones, gestión de miembros, o una persona en más de un equipo.** El caso es un solo equipo. Queda como supuesto, no se construye.
- **Roles y permisos de cualquier nivel**, ni básicos ni avanzados. Los roles son planos.

**Lo que no hace falta para validar H1, H2 ni H3:**

- **Editar el título y la fecha de vencimiento.** Para saber quién está en qué bastan reasignar y cambiar el estado. Un título o una fecha mal puestos no impiden ninguna de las dos decisiones.
- **Borrar o archivar tareas.** Lo terminado se oculta con el filtro por estado.
- **Filtrar por persona, buscar u ordenar.** Con 3 a 10 personas, la lista cabe en pantalla.
- **Analítica, métricas o informes dentro del producto.** El éxito se mide observando la daily, no instrumentando el producto, y a un manager no le importa.
- **App móvil o modo offline.** No cambian ninguna de las dos decisiones que el producto quiere facilitar.

## 5. Épicas del MVP

- **E1 «Cuentas y acceso»:** registrarse, iniciar y cerrar sesión, y que solo las personas con cuenta accedan al espacio compartido. Ya existe en su mayor parte (RF-1 a RF-4); lo nuevo es RF-5 y RF-6.
- **E2 «Gestión de tareas»:** crear tareas, cambiar su estado, reasignar su responsable, filtrar por estado y marcar las vencidas, todo sobre la lista compartida.
- **E3 «Actividad del equipo»:** que la lista refleje sola, en 10 segundos como máximo, lo que hacen los demás. **No incluye** sincronización instantánea ni presencia de personas.

## 6. Requisitos funcionales

Cada requisito se puede comprobar con un caso de prueba. **[EXISTE]** marca lo que el producto ya hace hoy.

### E1. Cuentas y acceso

- **RF-1 [EXISTE].** Una persona puede registrarse con email, contraseña (de 8 a 32 caracteres), confirmación de la contraseña y un nombre opcional. Un email ya registrado se rechaza con un mensaje que lo indica.
- **RF-2 [EXISTE].** Una persona registrada puede iniciar sesión con email y contraseña. Si las credenciales son incorrectas, el sistema lo rechaza con un único mensaje que no revela si falló el email o la contraseña.
- **RF-3 [EXISTE].** Al recargar la aplicación, una persona con la sesión iniciada sigue dentro sin volver a identificarse.
- **RF-4 [EXISTE].** Una persona puede cerrar sesión. Después de hacerlo, esa sesión ya no da acceso a nada protegido.
- **RF-5.** Una persona sin sesión iniciada no puede ver ni modificar ninguna tarea. Si intenta entrar en la lista, se le lleva al inicio de sesión.
- **RF-6.** Tras iniciar sesión o registrarse, la persona llega directamente a la lista de tareas. [SUPUESTO: la lista sustituye al perfil como pantalla de entrada.]

### E2. Gestión de tareas

- **RF-7.** Existe una única lista de tareas compartida. Toda persona con sesión iniciada ve todas las tareas, sin distinción por persona. [SUPUESTO: toda cuenta registrada es miembro del único equipo. Como el registro es abierto, cualquiera que se registre ve todas las tareas; para el caso de estudio es aceptable.]
- **RF-8.** Cada tarea de la lista muestra su título, el nombre de su responsable (o su email, si no tiene nombre), su estado y, si la tiene, su fecha de vencimiento.
- **RF-9.** Una persona puede crear una tarea indicando un título y un responsable, y opcionalmente una fecha de vencimiento (un día, sin hora).
  - El responsable se elige entre todas las personas con cuenta, incluida ella misma.
  - La tarea nueva aparece en la lista en estado **pendiente**. [SUPUESTO: el estado inicial es siempre "pendiente".]
- **RF-10.** El sistema rechaza crear una tarea sin título (o con un título solo de espacios) o sin responsable. Muestra un mensaje en castellano junto al campo que falta y conserva lo que ya se había escrito.
- **RF-11.** Desde la propia lista, sin abrir otra pantalla, una persona puede cambiar el estado de cualquier tarea a cualquiera de los otros dos estados (pendiente, en curso, hecho), en dos interacciones como máximo. [SUPUESTO: no hay transiciones prohibidas; por ejemplo, se puede volver de "hecho" a "pendiente" o "en curso".]
- **RF-12.** Desde la propia lista, una persona puede cambiar el responsable de cualquier tarea por cualquier persona con cuenta, incluida ella misma. El cambio no altera el estado de la tarea.
- **RF-13.** Cualquier persona con sesión iniciada puede cambiar el estado y el responsable de cualquier tarea, sea suya o no. No hay permisos distintos por persona.
- **RF-14.** Una persona puede filtrar la lista para ver solo las tareas de un estado (pendiente, en curso o hecho) o todas. El filtro activo se ve en pantalla. [SUPUESTO: al entrar, la lista muestra todas las tareas.]
- **RF-15.** Una tarea aparece marcada como **vencida** solo si tiene fecha de vencimiento, esa fecha es anterior al día de hoy y no está en "hecho".
  - Una tarea cuya fecha es hoy no está vencida.
  - Una tarea sin fecha nunca está vencida.
  - Una tarea en "hecho" nunca está vencida, aunque su fecha haya pasado.
  - [SUPUESTO: "hoy" se calcula según la fecha local de quien mira la lista.]
- **RF-16.** La lista tiene un orden estable: las tareas no cambian de posición entre una visita y la siguiente si nadie las ha modificado. [SUPUESTO: primero las más recientes por fecha de creación.]

### E3. Actividad del equipo

- **RF-17.** Mientras una persona tiene la lista abierta, las tareas que crean otras personas y los cambios que hacen en el estado o el responsable aparecen en su lista en **10 segundos como máximo**, sin que tenga que recargar ni pulsar nada.
- **RF-18.** Esa actualización automática no borra el filtro activo ni lo que la persona esté escribiendo en ese momento, por ejemplo una tarea a medio crear.
- **RF-19.** Si dos personas cambian la misma tarea casi a la vez, prevalece el último cambio y las dos acaban viendo el mismo resultado en 10 segundos como máximo. [SUPUESTO: no se avisa del conflicto.]
- **RF-20.** El producto no muestra en ningún sitio quién está conectado, cuándo fue la última actividad de una persona ni ningún otro indicador de presencia.

## 7. Requisitos no funcionales

- **RNF-1. Coste de actualizar.**
  - Cambiar el estado o el responsable de una tarea cuesta dos interacciones como máximo desde la lista.
  - Crear una tarea solo pide dos datos obligatorios: título y responsable.
- **RNF-2. Frescura.** Lo que ve una persona con la lista abierta nunca tiene más de 10 segundos de retraso respecto a lo que han hecho los demás (RF-17).
- **RNF-3. Idioma.** Toda la interfaz y todos los mensajes de error están en castellano.
- **RNF-4. Tamaño.** La lista sigue siendo usable, sin paginación, con 10 personas y hasta 200 tareas. [SUPUESTO: cifra de diseño para un equipo de 10 personas, no un dato medido.]
- **RNF-5. Privacidad y seguridad.**
  - Ninguna tarea ni ningún dato de una persona es accesible sin sesión iniciada.
  - La contraseña nunca se muestra ni se devuelve.
  - Por diseño, el producto no registra ni muestra actividad de las personas (RF-20).
- **RNF-6. Fechas.** La fecha de vencimiento es un día, sin hora, para que se lea igual en los tres husos horarios del equipo.
- **RNF-7. Calidad.** Los requisitos funcionales nuevos (RF-5 a RF-20) llegan con tests automatizados en todo lo que se puede comprobar desde el backend. Lo que es comportamiento de pantalla **no tiene test automatizado en el MVP**, porque el frontend no tiene herramienta de tests (sección 8). Eso afecta a:
  - RF-10: el mensaje junto al campo y conservar lo ya escrito.
  - RF-11: dos interacciones como máximo.
  - RF-14: el filtro activo se ve en pantalla.
  - RF-15: "hoy" según la fecha local de quien mira.
  - RF-18: la actualización automática no borra el filtro ni lo que se está escribiendo.
  - RF-20: no se muestra presencia en ningún sitio.
- **RNF-8. Plataforma.** Funciona en las versiones actuales de los navegadores de escritorio más comunes. [SUPUESTO: el uso móvil no se optimiza.]

## 8. Restricciones

- **Stack actual:** backend en AdonisJS 7 y frontend en React 19. El MVP se construye sobre él, sin cambiar de framework.
- **La autenticación ya existe** (registro, inicio y cierre de sesión, perfil) y se reutiliza tal cual. E1 no la rehace; solo añade lo indicado en RF-5 y RF-6.
- **Un único espacio compartido.** No se introduce el concepto de equipo ni de varios espacios.
- **Sin servicios ni integraciones de terceros** (mensajería, notificaciones, repositorios, calendario).
- **Sin sincronización instantánea:** la frescura pedida es de 10 segundos como máximo, no inmediata.
- **Tests:** hoy el frontend no tiene herramienta de tests y el backend no tiene ningún test. Por eso los requisitos de pantalla quedan sin test automatizado (RNF-7). Añadir tests de interfaz es un punto abierto (sección 10).

## 9. Métricas de éxito

Se miden con el equipo del caso de estudio durante **una semana de uso real**, por observación y preguntando al equipo, no con analítica dentro del producto, que queda fuera de alcance.

| Métrica | Cómo se mide | Éxito | Hipótesis |
|---|---|---|---|
| **M1 (principal).** Desaparece la ronda de "¿en qué estás?" | Se observa la daily al final de la semana | La ronda se ha cancelado y nadie ha pedido que vuelva | H3 |
| **M2.** Preguntas de estado por chat | El equipo cuenta los "¿en qué estás?" y "¿cómo va?" de la semana frente a la anterior | Bajan claramente. [SUPUESTO: umbral orientativo, al menos la mitad que la semana anterior] | H1, H3 |
| **M3.** Información vieja | Veces que en la daily alguien dice "eso ya no está así" | [SUPUESTO: como mucho una vez en la semana] | H1 |
| **M4.** Trabajo duplicado | Casos de dos personas empezando lo mismo sin saberlo | Cero en la semana | H2 |

**Criterio de fracaso:** si al final de la semana el equipo sigue haciendo la ronda de "¿en qué estás?" igual que antes, el MVP no ha funcionado, aunque las otras métricas salgan bien.

**Riesgos que vigilan estas métricas:**

- **Riesgo número 1: que la información se quede vieja (M3).** Si pasa, el producto pierde el sentido. La mitigación es que actualizar cueste dos clics, no obligar a nadie.
- **"Libre" significa "pendiente", y coger una tarea es reasignársela.** Como el responsable es obligatorio, coger una tarea pendiente es quitársela a alguien, y eso puede reabrir la conversación de "¿la ibas a hacer tú?" (M2).
- **La herramienta trabaja con tareas, no con módulos (M4).** Solo evita solapamientos como el del caso de estudio si el trabajo se apunta como tarea antes de empezar y el título deja ver qué se toca.

## 10. Puntos abiertos

Son decisiones pendientes: ninguna cambia lo que está dentro o fuera del alcance mientras no se decida. La fecha de vencimiento y el filtrado por estado siguen dentro, en E2.

**Decisiones de producto:**

- **Qué significa "libre" (pieza 4 del alcance, RF-12).** Como el responsable es obligatorio, coger una tarea pendiente es quitársela a alguien. *Para decidir:* observar en la semana de prueba si eso genera el "¿la ibas a hacer tú?".
- **Pantalla de entrada (RF-6).** La lista sustituye al perfil por un supuesto, no por una decisión. *Para decidir:* confirmarlo con el caso de uso de "llego por la mañana y veo cómo está todo".
- **Vista por defecto del filtro (RF-14): todas o solo lo pendiente.** Mostrar todas sirve para ver quién está en qué; mostrar lo pendiente, para elegir qué coger. *Para decidir:* cuál de las dos decisiones del producto tiene prioridad al entrar.
- **Orden de la lista (RF-16).** El orden por fecha de creación es un supuesto. Ordenar por estado o por vencimiento serviría a otra lectura de la lista. *Para decidir:* la misma prioridad del punto anterior.
- **Transiciones libres entre estados (RF-11).** Permitir reabrir lo que está en "hecho" es un supuesto. *Para decidir:* si reabrir es un caso real del equipo o una fuente de errores.
- **El último cambio gana sin avisar (RF-19).** *Para decidir:* si con 3 a 10 personas los cambios simultáneos sobre la misma tarea son frecuentes o anecdóticos.
- **Registro abierto: todo el que se registra ve todas las tareas (RF-7).** *Para decidir:* si el caso de estudio tolera esa exposición o necesita cerrar el acceso. Cerrarlo choca con dejar la gestión de miembros fuera del alcance.
- **Qué huso horario manda en "hoy" (RF-15).** Con 3 husos horarios, la misma tarea puede estar vencida para una persona y no para otra. *Para decidir:* si cada persona debe ver su propio "hoy" o todo el equipo debe ver el mismo.
- **Una fecha de vencimiento mal puesta no se puede corregir**, porque editarla está fuera del alcance, y la marca de vencida queda mal para siempre. *Para decidir:* si reasignar o cerrar la tarea basta como corrección, o si editar la fecha tiene que entrar.
- **Volumen de tareas (RNF-4).** Como no se borra ni se archiva, lo terminado se acumula, y el límite de 200 tareas es un supuesto. *Para decidir:* el volumen real tras unas semanas de uso.
- **M4 no se puede concluir en una semana.** El único duplicado conocido ocurrió una vez, así que "cero en la semana" puede salir por azar. *Para decidir:* alargar la ventana de medida o aceptar M4 como no concluyente.

**Subsanables durante la construcción o la preparación de la prueba:**

- **Tests de interfaz (RNF-7).** Los requisitos de pantalla no tienen test automatizado en el MVP. *Para decidir:* si se añade una herramienta de tests al frontend y con qué coste.
- **Línea base de M2.** Comparar con la semana anterior exige que alguien cuente las preguntas por chat de esa semana, antes de empezar a usar FlowSync. *Para decidir:* quién la cuenta y cómo.
