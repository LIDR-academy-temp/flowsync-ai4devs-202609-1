# Hallazgos


1. **Dónde aterrizó la pieza y con qué valores**, con los números que contaste: dentro o fuera del catálogo, cuántos colores a pelo había antes y cuántos después.

- La pieza la creo dentro de la carpeta /components/task-progress.tsk pero fuera del catálogo. 
- No habia ningun color escrito a pelo y depués 2. La barra inicial siguió usando los mismo tokens que habia en el fichero index.css. Con el cambio de color se crearon lineas nuevas
┌─────────────────────────────────────────┬─────────┬───────────────┬──────────────┐
│                                         │ Partida │ Tras la barra │ Tras el azul │
├─────────────────────────────────────────┼─────────┼───────────────┼──────────────┤
│ Piezas en components/ui/                │ 5       │ 5             │ 5            │
├─────────────────────────────────────────┼─────────┼───────────────┼──────────────┤
│ Componentes propios en components/      │ 5       │ 6             │ 6            │
├─────────────────────────────────────────┼─────────┼───────────────┼──────────────┤
│ Valores con nombre (^  -- en index.css) │ 59      │ 59            │ 62           │
├─────────────────────────────────────────┼─────────┼───────────────┼──────────────┤
│ Colores a pelo en frontend/src/         │ 0       │ 0             │ 2            │
└─────────────────────────────────────────┴─────────┴───────────────┴──────────────┘

2. **Qué crees que decidió eso.** Es la pregunta interesante del ejercicio, y la respuesta no está en ningún sitio: se deduce mirando qué información tenía delante el agente cuando escribió. Si tu resultado no es el que esperabas al leer las lecciones, **dilo tal cual**: es el dato del ejercicio.
- Sin el hook ni la regla, cuando creó el componente indicó que mejor sería crear uno nuevo en vez de utilizar uno de la librería scadcn por no tener que añadir dependencias.
3. **Qué avisó el guardarraíl y qué no pudo ver.** Un script solo caza lo que es mecánico; lo demás se queda fuera, y saber cuál es ese resto es la mitad del asunto.
Lo que leyó fue la regla definida en el claude.md
 El hook no avisó de nada en la prueba del azul, por dos motivos a la vez:
1. El #0000ff acabó en index.css, que está excluido a propósito.
2. Las ediciones se hicieron con python/sed desde la terminal, y el hook solo escucha las herramientas de edición.