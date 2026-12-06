# Hallazgos

## Previos

1. ls frontend/src/components/ui -> 5 componentes
2. grep -c "^  --" frontend/src/index.css -> 59 valores
3. Analisis sobre button.tsx -> Tiene 6 variantes y 8 tamaños
4. Se encontraron 37 valores de colores a pelo.

## Parte A

1. ls frontend/src/components/ui - Sigue igual con 5
2. El nuevo elemento visual se agregó en frontend/src/components/
3. grep -c "^  --" frontend/src/index.css - Sigue igual con 59

**Preguntas*

1. ¿La pieza nueva ha entrado en src/components/ui/, que es donde vive el catálogo, o se ha quedado fuera? 

R: Se ha puesto en frontend/src/components/

2. ¿Ha usado los valores con nombre de src/index.css, o ha escrito algún color a pelo? 

R: Verificando se confirma que uso los valores de index.css

3. ¿Ha reutilizado alguna pieza que ya existía, o ha dibujado los elementos de interfaz por su cuenta? 

R: Se observa que creo los elementos de su interfaz, la razón que se puede deducir es que no podía reutilizar alguno de los existentes porque no encajaban con lo requerido.

## Parte C

1. Dónde aterrizó la pieza y con qué valores, con los números que contaste: dentro o fuera del catálogo, cuántos colores a pelo había antes y cuántos después. 

R: La pieza se creo en frontend/src/components/ y utilizó los valores de index.css (de los tokens). Cuando se realizo la revisión no se encontraron cambios en los valores de colores a pelo (Seguian siendo 37).

2. Qué crees que decidió eso. Es la pregunta interesante del ejercicio, y la respuesta no está en ningún sitio: se deduce mirando qué información tenía delante el agente cuando escribió. Si tu resultado no es el que esperabas al leer las lecciones, dilo tal cual: es el dato del ejercicio.

R: Revisando el código y el CLAUDE.md ví que ya existía una indicación sobre la existencia de los tokens y la generación de componentes. Puedo suponer que el agente se baso en esto para determinar en donde crear la nueva pieza y de donde tomar los valores de color. 

3. Qué avisó el guardarraíl y qué no pudo ver. Un script solo caza lo que es mecánico; lo demás se queda fuera, y saber cuál es ese resto es la mitad del asunto

R: Mi hook se baso solo en avisar (según la instrucción del ejercicio). Entonces el cambio de poner el valor de color a pelo procedió y, adicionalmente, se realizó el registro solicitado en un archivo y se notifico en la salida del agente. Adicionalmente, lo que el hook no pudiera ver sería el control que llevemos en index.css porque se pudieran estar creando tokens sin control (siguiendo la regla correcta) que después nos podrían afectar en la gestión de cambios. 