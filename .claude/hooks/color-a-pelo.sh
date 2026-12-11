#!/usr/bin/env bash
# PostToolUse (Write|Edit): avisa cuando lo que se acaba de escribir en
# `frontend/src/` trae un color a pelo en vez de un valor con nombre. AVISA, NO
# BLOQUEA: siempre sale con 0. `frontend/src/index.css` queda fuera, porque es
# la capa donde el valor literal sí se escribe.
#
# Mira solo el texto que se escribe, no el archivo entero: así no repite el
# aviso por algo que ya estaba ahí cada vez que se toca otra línea.
#
# Lo que NO ve:
#   - Lo que se escribe desde Bash (`sed -i`, un heredoc, `npx shadcn add`).
#   - Un color partido en dos (`'#' + hex`, `bg-${tono}-600`) o un Edit que
#     solo cambia un trozo (`600` por `700`).
#   - Si el valor con nombre elegido es el que tocaba, o si la pieza ya existía
#     en el catálogo. Eso lo dice la regla del CLAUDE.md, no un script.
# Puede equivocarse con algo que parece un hexadecimal (`#123` en un comentario).
set -uo pipefail

entrada=$(cat)

# `tr -d '\r'`: el jq de Windows termina las líneas en CRLF.
archivo=$(printf '%s' "$entrada" \
  | jq -r '.tool_response.filePath? // .tool_input.file_path? // empty' 2>/dev/null \
  | tr -d '\r' | tr '\\' '/')

case "/$archivo" in
  */frontend/src/index.css) exit 0 ;;
  */frontend/src/*.ts | */frontend/src/*.tsx) ;;
  */frontend/src/*.js | */frontend/src/*.jsx) ;;
  */frontend/src/*.css) ;;
  *) exit 0 ;;
esac

texto=$(printf '%s' "$entrada" \
  | jq -r '.tool_input | .content? // .new_string? // empty' 2>/dev/null | tr -d '\r')
[ -n "$texto" ] || exit 0

buscar() { printf '%s\n' "$texto" | grep -oE "$1"; }

paleta='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
nombres='white|black|gray|grey|red|orange|yellow|green|blue|purple|pink'

hallazgos=$(
  {
    # Hexadecimal de 3, 4, 6 u 8 cifras.
    buscar '(^|[^[:alnum:]_.&/#-])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})($|[^[:alnum:]_-])' \
      | grep -oE '#[0-9a-fA-F]+'
    # rgb(29, 78, 216), oklch(0.5 0.2 20)... con un número dentro, no con var().
    # `_` es como Tailwind escribe un espacio dentro de los corchetes.
    buscar '(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([[:space:]_]*[0-9.-][^)]*\)?'
    # Clases de la paleta cruda de Tailwind: bg-blue-600, text-white.
    buscar "[a-z]+-(($paleta)-(50|[1-9]00|950)|white|black)($|[^[:alnum:]_-])" \
      | grep -oE '[a-z]+(-[a-z]+)*(-[0-9]+)?'
    # Nombres de color de CSS: color: 'red', background: blue, fill="black".
    buscar "([cC]olor|background|fill|stroke)[\"']?[[:space:]]*[:=][[:space:]]*\{?[\"']?($nombres)($|[^[:alnum:]_-])"
  } | sed 's/^[[:space:]]*//' | sort -u | head -n 10
)
[ -n "$hallazgos" ] || exit 0

aviso="Color a pelo en frontend/src/${archivo#*frontend/src/}: $(printf '%s\n' "$hallazgos" | paste -sd '|' - | sed 's/|/, /g'). Usa un valor con nombre de frontend/src/index.css (bg-primary, text-destructive...); si no hay ninguno que sirva, decláralo ahí primero. Es un aviso: el cambio se ha guardado."

# systemMessage lo ve la persona; additionalContext lo lee el agente.
jq -n --arg aviso "$aviso" '{
  systemMessage: $aviso,
  hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $aviso }
}'
exit 0
