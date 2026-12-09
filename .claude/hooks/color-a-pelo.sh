#!/usr/bin/env bash
# PostToolUse (Write|Edit): AVISA, no bloquea, cuando el texto que el agente
# acaba de escribir en frontend/src/ trae un color escrito a pelo:
#   - hexadecimales (#fff, #1a2b3c, #1a2b3cff), también dentro de clases de
#     Tailwind con valor arbitrario (`bg-[#1a2b3c]`)
#   - funciones de color (rgb, rgba, hsl, hsla, hwb, lab, lch, oklab, oklch,
#     color-mix)
#   - colores de la paleta de Tailwind (`bg-blue-500`, `text-red-600/50`) y
#     `white`/`black` (`text-white`, `bg-black`), que se saltan los valores con
#     nombre de src/index.css (`bg-primary`, `text-muted-foreground`…)
# `frontend/src/index.css` queda fuera: es la capa donde el valor literal sí se
# escribe.
#
# Solo mira el texto NUEVO de la llamada (`content` en Write, `new_string` en
# Edit), no el fichero entero: un color que ya estaba no es culpa de este cambio.
# Como la herramienta ya ha escrito el fichero, no hay nada que impedir: el
# aviso llega al agente como contexto (additionalContext) y a la persona como
# mensaje (systemMessage), y el hook sale siempre con 0.
#
# ESTO ES UNA RED, NO UN CANDADO. Lo que NO ve:
#   - Colores con nombre de CSS (`red`, `rebeccapurple`, `transparent`) en un
#     `style={{ color: 'red' }}` o en una cadena: son palabras corrientes y
#     avisar de ellas dispararía falsos avisos por todas partes.
#   - Un color armado por trozos (`'#' + hex`, plantillas, variables).
#   - Lo que se escriba fuera de Write/Edit: `sed -i`, `cat > fichero`, el CLI
#     de shadcn, o cualquier script lanzado desde Bash.
#   - Un valor con nombre mal elegido: `bg-primary` donde tocaba `bg-destructive`
#     pasa, porque el script no sabe qué significa cada color.
#   - Que una pieza de interfaz nueva salga de donde debe (ver CLAUDE.md): eso
#     no es mecánico y por eso está escrito como regla y no aquí.
#   - Falsos avisos que sí da: un ancla (`href="#cab"`) o un identificador que
#     parezca un hexadecimal de 3, 4, 6 u 8 dígitos. Es un aviso, no un bloqueo.
set -uo pipefail

entrada=$(cat)

ruta=$(printf '%s' "$entrada" | jq -r '.tool_input.file_path // empty')
[ -n "$ruta" ] || exit 0

raiz="${CLAUDE_PROJECT_DIR:-}"
[ -n "$raiz" ] || raiz=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0

# Solo frontend/src/, y fuera index.css.
case "$ruta" in
  "$raiz/frontend/src/index.css") exit 0 ;;
  "$raiz/frontend/src/"*) ;;
  *) exit 0 ;;
esac

# Ficheros donde puede haber un color: código y estilos, no imágenes ni JSON.
case "$ruta" in
  *.ts | *.tsx | *.js | *.jsx | *.css | *.html) ;;
  *) exit 0 ;;
esac

texto=$(printf '%s' "$entrada" | jq -r '.tool_input.content // .tool_input.new_string // empty')
[ -n "$texto" ] || exit 0

paleta='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
utilidades='bg|text|border|ring|ring-offset|fill|stroke|from|via|to|outline|divide|shadow|accent|caret|decoration|placeholder'

hexadecimal="(#[0-9a-fA-F]{8}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{4}|#[0-9a-fA-F]{3})([^[:alnum:]_-]|$)"
funcion="(^|[^[:alnum:]_-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix)\\("
clase="(^|[^[:alnum:]_-])(${utilidades})-(((${paleta})-[0-9]{2,3})|white|black)([^[:alnum:]_-]|$)"

# Cada patrón por separado: con uno solo, el carácter de contexto que consume
# una coincidencia le quita el contexto a la siguiente (`#fff rgb(…)`).
encontrados=$(
  for patron in "$hexadecimal" "$funcion" "$clase"; do
    printf '%s\n' "$texto" | grep -Eo "$patron"
  done | sed -E 's/^[^[:alnum:]#]+//; s/[^[:alnum:])]+$//' | sort -u | head -n 8
)
[ -n "$encontrados" ] || exit 0

lista=$(printf '%s' "$encontrados" | paste -sd ',' - | sed 's/,/, /g')
rel="${ruta#"$raiz"/}"

aviso="AVISO de color-a-pelo.sh: ${rel} lleva un color escrito a pelo (${lista}). Los colores de la interfaz salen de los valores con nombre de frontend/src/index.css (bg-primary, text-muted-foreground, bg-destructive…). Usa uno de ellos; si no hay ninguno que sirva, el valor nuevo se define allí, no aquí. Esto es un aviso: la escritura ya está hecha y no se ha bloqueado nada."

jq -n --arg aviso "$aviso" '{
  systemMessage: $aviso,
  hookSpecificOutput: {
    hookEventName: "PostToolUse",
    additionalContext: $aviso
  }
}'

exit 0
