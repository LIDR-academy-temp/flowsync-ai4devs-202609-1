# Prompts


## Cómo rellenarlo

- Un apartado `## Prompt N` por cada prompt.
- **Pega el prompt tal cual lo lanzaste**, dentro del bloque de código, aunque ocupe diez líneas
  y aunque tenga faltas. No lo reescribas para que quede bien: el que arreglaste mentalmente
  después no es el que lanzaste.
- Incluye también los que **no funcionaron**. Suelen ser los más útiles de leer.
- `Modelo` y `Herramienta` en todos. Si cambiaste de una a otra a mitad, se nota aquí.

Borra el ejemplo de abajo cuando escribas el primero.

---

## Prompt 1

**Modelo:** Sonnet 5.5 (esfuerzo high)
**Herramienta:** Claude Code

```
Migra el proyecto de SQLite a PostgreSQL en Docker, con una base de datos para desarrollo y otra para pruebas. Toma en consideración los siguientes lineamientos/restricciones y DEBES conservar intactas las migraciones existentes y no intentes buscar mejoras de las mismas.
-El archivo de Compose se llama compose.yaml y define dos servicios, db y db-test.
-Usa pgvector/pgvector:pg17, que incluye PostgreSQL 17 con la extensión pgvector.
-Usa los puertos 54410 para desarrollo y 54411 para pruebas. Valida que no se tenga alguna instancia de PostgreSQL en esos puertos.
-La base de pruebas va en memoria, sin volumen para que los datos de una ejecución no quedan guardados para la siguiente.
-Configura una comprobación de salud en ambos servicios. El arranque debe esperar a que las dos bases acepten conexiones. En el primer arranque, PostgreSQL todavía está inicializando la base cuando otros procesos pueden intentar conectarse.
-Omite la clave version de compose.yaml. Está obsoleta y Docker muestra un aviso si la incluyes.
-Haz que la batería de pruebas se conecte a la base de pruebas mediante su propio archivo de entorno. El framework lo carga solo en ese entorno.
-Añade atajos en el Makefile para arrancar y detener las bases, ejecutar las migraciones en ambas y lanzar las pruebas.
```

**Qué salió:** funcionó a la primera una vez relanzado: compose.yaml con db/db-test sanos (54410/54411), migraciones intactas, `make test` en verde (23/23). Typecheck en rojo por tipos de `adonisrc.ts` (no tocado).
