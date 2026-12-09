#!/usr/bin/env bash
# PostToolUse (Write|Edit): avisa, sin bloquear (exit 0), si el fichero que se
# acaba de escribir en frontend/src/ trae un color a pelo: un hexadecimal
# (#1D4ED8) o una clase de paleta cruda (bg-blue-600). frontend/src/index.css
# queda fuera: ahí es donde el valor literal sí se escribe, con nombre.
#
# ESTO ES UNA RED, NO UN CANDADO. Lo que NO ve:
#   - Un color que no sea hexadecimal ni clase numerada: rgb(), oklch(),
#     text-white, o un nombre suelto como "blue".
#   - El color armado a trozos (concatenación, variable, plantilla) o metido
#     en un fichero que este evento no ha escrito.
#   - Una pieza de interfaz dibujada fuera del catálogo si no lleva un color
#     de esos. Eso no se puede mirar con grep; está escrito en CLAUDE.md.
#   - Nada que no pase por Write o Edit.
set -uo pipefail

input=$(cat)
file=$(printf '%s' "$input" | jq -r '.tool_response.filePath // .tool_input.file_path // empty' 2>/dev/null || true)
[ -n "$file" ] || exit 0

case "$file" in
  */frontend/src/index.css | frontend/src/index.css) exit 0 ;;
  */frontend/src/* | frontend/src/*) ;;
  *) exit 0 ;;
esac

[ -f "$file" ] || exit 0

re_hex='#[0-9a-fA-F]{8}([^0-9a-fA-F]|$)|#[0-9a-fA-F]{6}([^0-9a-fA-F]|$)|#[0-9a-fA-F]{4}([^0-9a-fA-F]|$)|#[0-9a-fA-F]{3}([^0-9a-fA-F]|$)'
re_paleta='(bg|text|border|border-x|border-y|border-t|border-r|border-b|border-l|ring|ring-offset|outline|fill|stroke|from|via|to|divide|placeholder|caret|accent|shadow|decoration|inset)-(slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|100|200|300|400|500|600|700|800|900|950)'

hallazgos=$(grep -nE -e "$re_hex" -e "$re_paleta" "$file" 2>/dev/null | head -n 8 || true)
[ -n "$hallazgos" ] || exit 0

aviso=$(
  printf '%s\n' "AVISO de color-a-pelo.sh (la escritura no se ha bloqueado): $file tiene un color a pelo."
  printf '%s\n' "$hallazgos"
  printf '%s\n' "El color de la interfaz sale de los tokens de frontend/src/index.css. Un hexadecimal o una clase de paleta cruda (bg-blue-600) no. frontend/src/index.css queda fuera de este aviso."
)

{
  echo "$aviso"
} >&2

jq -n --arg msg "$aviso" '{
  hookSpecificOutput: {
    hookEventName: "PostToolUse",
    additionalContext: $msg
  }
}'

exit 0
