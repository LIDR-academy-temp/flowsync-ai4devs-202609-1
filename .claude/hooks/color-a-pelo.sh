#!/usr/bin/env bash
# PostToolUse (Write|Edit|MultiEdit): AVISA, no bloquea, cuando se escribe un
# color a pelo en frontend/src/. Los colores viven como tokens en
# frontend/src/index.css (Tailwind v4 + shadcn/ui), y el resto del código los usa
# por su nombre (`bg-primary`, `text-muted-foreground`, `var(--…)`). Ese fichero
# queda fuera a propósito: es la capa donde el valor literal sí se escribe.
#
# Lo que cuenta como color a pelo:
#   - hexadecimal: #fff, #ffff, #ffffff, #ffffffff (también dentro de `bg-[#…]`)
#   - funciones de color: rgb(), rgba(), hsl(), hsla(), hwb(), lab(), lch(),
#     oklab(), oklch(), color()
#   - la paleta fija de Tailwind en una utilidad: `bg-red-500`, `text-slate-700/50`,
#     `border-white`, `from-black`… en vez del token del tema.
#
# Solo mira el texto que se acaba de escribir (`content` de Write, `new_string`
# de Edit, cada `new_string` de MultiEdit), no el fichero entero: avisa de lo que
# entra ahora, no de lo que ya estaba.
#
# ESTO ES UN AVISO, NO UN CANDADO. Lo que NO ve:
#   - Nombres de color de CSS (`color: 'red'`, `style={{ background: 'tomato' }}`):
#     distinguirlos de cualquier otra cadena daría más ruido que ayuda.
#   - Un color armado por partes (`'#' + hex`, plantillas, variables) o que llega
#     de fuera de src/ (un JSON, una dependencia).
#   - Lo que se escriba sin pasar por Write/Edit (por ejemplo, `sed` desde Bash).
#   - Puede dar falsos positivos con un `#` seguido de 3, 4, 6 u 8 letras
#     hexadecimales que no sea un color (`#fade`, `#add`).
set -uo pipefail

input=$(cat)

file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // .tool_response.filePath // empty')
[ -n "$file" ] || exit 0

src="${CLAUDE_PROJECT_DIR:-.}/frontend/src/"
case "$file" in
  "${src}index.css") exit 0 ;;
  "$src"*) ;;
  *) exit 0 ;;
esac

# Lo recién escrito, sea cual sea la herramienta.
written=$(printf '%s' "$input" | jq -r '
  .tool_input
  | [.content, .new_string, (.edits // [] | .[].new_string)]
  | map(select(. != null))
  | join("\n")')
[ -n "$written" ] || exit 0

palette='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
utility='bg|text|border(-[xytrblse])?|ring(-offset)?|outline|divide|fill|stroke|from|via|to|decoration|placeholder|caret|accent|shadow|inset-shadow|inset-ring'

matches=$(
  {
    # Hexadecimal: delante no puede haber letra, cifra, `&` (entidad HTML
    # `&#123;`) ni `_`; detrás, nada que alargue el identificador.
    printf '%s\n' "$written" \
      | grep -oE '(^|[^[:alnum:]_&])#([[:xdigit:]]{8}|[[:xdigit:]]{6}|[[:xdigit:]]{3,4})([^[:alnum:]_-]|$)' \
      | grep -oE '#[[:xdigit:]]+'
    # Funciones de color.
    printf '%s\n' "$written" \
      | grep -oiE '(^|[^[:alnum:]_-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)' \
      | sed -E 's/^[^[:alpha:]]//'
    # Paleta fija de Tailwind (con variantes `hover:` y opacidad `/50`).
    printf '%s\n' "$written" \
      | grep -oE "(^|[^[:alnum:]_-])-?(${utility})-((${palette})-(50|[1-9]00|950)|white|black)(/[0-9]+)?([^[:alnum:]_-]|$)" \
      | sed -E 's/^[^-[:alnum:]]//; s/[^[:alnum:]/]$//'
  } | sort -u
)
[ -n "$matches" ] || exit 0

rel="${file#"${CLAUDE_PROJECT_DIR:-.}"/}"
list=$(printf '%s\n' "$matches" | sed 's/^/  - /')

msg="AVISO de color-a-pelo.sh: en ${rel} se ha escrito un color a pelo:
${list}
Los colores van como tokens en frontend/src/index.css y se usan por su nombre (bg-primary, text-destructive, var(--…)). Si el color no existe como token, se añade allí y se usa desde aquí. No bloquea: si es deliberado, sigue."

jq -n --arg msg "$msg" '{
  systemMessage: $msg,
  hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $msg }
}'
exit 0
