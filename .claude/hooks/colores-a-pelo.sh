#!/usr/bin/env bash
# PostToolUse (Write|Edit|MultiEdit): AVISA, no bloquea, cuando lo que se acaba
# de escribir en frontend/src/ trae un color a pelo. El color se pide al tema
# (`bg-primary`, `text-muted-foreground`, `var(--border)`…), y el valor literal
# vive solo en frontend/src/index.css, que por eso queda fuera de la revisión.
#
# Qué cuenta como color a pelo:
#   - Hexadecimal: #rgb, #rgba, #rrggbb, #rrggbbaa (también dentro de
#     `bg-[#...]`).
#   - Funciones de color: rgb(), rgba(), hsl(), hsla(), hwb(), lab(), lch(),
#     oklab(), oklch(), color().
#   - Colores de la paleta de Tailwind en una utilidad (`bg-blue-500`,
#     `text-white`, `border-zinc-200`…), que se saltan los tokens igual.
#
# Solo mira lo que se acaba de escribir (el `content` de Write o los
# `new_string` de Edit/MultiEdit), no el fichero entero: un fichero que ya
# traía un literal no avisa en cada edición. Las líneas que da salen de buscar
# ese literal en el fichero ya guardado.
#
# ESTO ES UN AVISO, NO UN CANDADO. Lo que NO ve:
#   - Lo que no escribe Claude con Write/Edit: el CLI de shadcn, un `sed`, un
#     heredoc por Bash, o lo que se edite a mano.
#   - Nombres de color CSS sueltos (`color: 'red'`, `fill="black"`): son palabras
#     corrientes y darían más falsos avisos que aciertos.
#   - Un color armado en tiempo de ejecución (`'#' + hex`, una plantilla).
# Y puede avisar de más: un `#123` en un texto («tarea #123») parece un hex.
set -uo pipefail

entrada=$(cat)

f=$(printf '%s' "$entrada" | jq -r '.tool_input.file_path // empty')
[ -n "$f" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-}"
[ -n "$root" ] || root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0

case "$f" in
  "$root"/frontend/src/index.css) exit 0 ;;
  "$root"/frontend/src/*) ;;
  *) exit 0 ;;
esac

escrito=$(printf '%s' "$entrada" | jq -r '
  .tool_input
  | if .content then .content
    elif .edits then ([.edits[].new_string] | join("\n"))
    else (.new_string // "") end')
[ -n "$escrito" ] || exit 0

paleta='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
utilidad='bg|text|border|border-[trblxyse]|ring|ring-offset|outline|divide|fill|stroke|from|via|to|shadow|accent|caret|placeholder|decoration'
re_hex='(^|[^&[:alnum:]_])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})([^[:alnum:]_]|$)'
re_func='(^|[^[:alnum:]_-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\('
re_tw="(^|[^[:alnum:]_-])(${utilidad})-((${paleta})-[0-9]{2,3}|black|white)(/[0-9]+)?([^[:alnum:]_-]|$)"

# Los literales distintos que aparecen en lo escrito, ya sin el borde que
# captura la expresión. Antes se parte en trozos (espacios, comillas, llaves…):
# si no, en `bg-blue-500 text-white` el espacio lo gasta el primer acierto como
# borde y el segundo no se ve.
literales=$(printf '%s\n' "$escrito" \
  | tr -s " \t\"'\`{},;=<>" '\n' \
  | grep -oE -e "$re_hex" -e "$re_func" -e "$re_tw" \
  | sed -E 's/^[^#[:alnum:]]//; s/[^[:alnum:]/(]$//' \
  | sort -u)
[ -n "$literales" ] || exit 0

rel="${f#"$root"/}"
detalle=""
while IFS= read -r lit; do
  [ -n "$lit" ] || continue
  lineas=$(grep -nF -- "$lit" "$f" 2>/dev/null | cut -d: -f1 | paste -sd, - | sed 's/,/, /g')
  case "$lineas" in
    "") donde="" ;;
    *,*) donde=" (líneas ${lineas})" ;;
    *) donde=" (línea ${lineas})" ;;
  esac
  detalle+="  - \`${lit}\`${donde}"$'\n'
done <<< "$literales"

aviso="Aviso de colores-a-pelo.sh: ${rel} trae colores escritos a pelo:
${detalle}El color sale de los tokens del tema (bg-primary, text-muted-foreground, border-border, var(--…)). Si ningún token sirve, se añade uno en frontend/src/index.css (en :root y en .dark, y en @theme inline) y se usa por su nombre. No es un bloqueo: si el literal está justificado, dilo."

jq -n --arg ctx "$aviso" --arg msg "Colores a pelo en ${rel}" '{
  systemMessage: $msg,
  hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $ctx }
}'
exit 0
