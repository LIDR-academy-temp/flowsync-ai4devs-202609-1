#!/usr/bin/env bash
# PostToolUse (Write|Edit): AVISA, sin bloquear, cuando lo que se acaba de
# escribir en un fichero de frontend/src/ trae un color a pelo en vez de un
# token de src/index.css. Busca en el texto nuevo, no en todo el fichero, para
# no repetir en cada edición los colores que ya estaban:
#   - hexadecimales: #rgb, #rgba, #rrggbb, #rrggbbaa (también en `bg-[#...]`)
#   - funciones de color: rgb(), rgba(), hsl(), hsla(), hwb(), lab(), lch(),
#     oklab(), oklch(), color()
#   - clases de la paleta de Tailwind: bg-blue-600, text-zinc-500/80,
#     border-white, from-black…
# frontend/src/index.css queda fuera: es la capa donde el valor literal SÍ se
# escribe, para darle nombre.
#
# ESTO ES UN AVISO, NO UN CANDADO. Lo que NO ve:
#   - Colores por nombre de CSS (`color: 'red'`, `fill="navy"`): confundirlos
#     con texto normal daría más ruido que avisos.
#   - Clases armadas por partes (`bg-${color}-600`) o colores que llegan de
#     una variable, de la API o de otro fichero.
#   - Lo que no pasa por Write o Edit (un `sed` o un `cat >` desde Bash).
#   - Algún falso positivo: un ancla `#add` o `#bad` tiene forma de hex.
set -uo pipefail

entrada=$(cat)

f=$(printf '%s' "$entrada" | jq -r '.tool_response.filePath // .tool_input.file_path // empty')
[ -n "$f" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-}"
[ -n "$root" ] || root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0

case "$f" in
  "$root"/frontend/src/index.css) exit 0 ;;
  "$root"/frontend/src/*) ;;
  *) exit 0 ;;
esac
rel=${f#"$root"/}

# Solo lo nuevo: el contenido entero en Write, el reemplazo en Edit.
nuevo=$(printf '%s' "$entrada" | jq -r '
  [.tool_input.content, .tool_input.new_string, (.tool_input.edits[]?.new_string)]
  | map(select(type == "string")) | join("\n")')
[ -n "$nuevo" ] || exit 0

paleta='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
utilidad='bg|text|border(-[trblxyse])?|ring(-offset)?|outline|divide|fill|stroke|decoration|shadow|accent|caret|placeholder|from|via|to'
re_hex='#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})'
re_funcion='(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\('
re_clase="(${utilidad})-((${paleta})-(50|[1-9]00|950)|black|white)(/[0-9]+)?"

# Los bordes se miran con lookarounds de Perl y no se consumen: así dos
# colores seguidos (`bg-blue-600 text-zinc-500`) salen los dos, y no se pescan
# trozos de otra palabra (`&#123;`, `id#abc12`, `bg-blue-6000`).
encontrados=$(printf '%s\n' "$nuevo" | RE_HEX="$re_hex" RE_FUNCION="$re_funcion" RE_CLASE="$re_clase" perl -ne '
  while (/(?<![\w&])($ENV{RE_HEX})(?![\w-])/g)               { print "$1\n" }
  while (/(?<![\w-])($ENV{RE_FUNCION})/g)                     { print "$1\n" }
  while (/(?<![\w-])($ENV{RE_CLASE})(?![\w\/-])/g)            { print "$1\n" }
' | sort -u)
[ -n "$encontrados" ] || exit 0

detalle=""
while IFS= read -r tok; do
  [ -n "$tok" ] || continue
  lineas=$(grep -nF -- "$tok" "$f" 2>/dev/null | cut -d: -f1 | paste -sd, -)
  detalle+="  - ${tok}${lineas:+ (línea ${lineas})}"$'\n'
done <<< "$encontrados"

aviso="AVISO de colores-a-pelo.sh: ${rel} trae colores escritos a pelo:
${detalle}En frontend/src/ los colores salen de los tokens con nombre de frontend/src/index.css (bg-primary, text-muted-foreground, border-border, bg-destructive…). Si ninguno encaja, añade antes el token en index.css, con su valor en :root y en .dark, y úsalo por su nombre. No es un bloqueo: si el literal es intencionado (p. ej. un componente generado por shadcn), dilo al responder."

jq -n --arg aviso "$aviso" --arg corto "Colores a pelo en ${rel}" '{
  systemMessage: $corto,
  hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $aviso }
}'
exit 0
