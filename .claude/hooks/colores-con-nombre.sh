#!/usr/bin/env bash
# PostToolUse (Write|Edit|MultiEdit): AVISA, no bloquea, cuando lo que se acaba
# de escribir en frontend/src/ lleva un color a pelo:
#   - hexadecimales (#1D4ED8, también dentro de una clase arbitraria bg-[#...])
#   - clases de paleta cruda de Tailwind (bg-blue-600, text-slate-500...)
#   - black/white sin token (text-white, bg-black...)
#   - funciones de color literales (rgb(), rgba(), hsl(), hsla(), oklch())
# frontend/src/index.css queda fuera: es la capa donde se declaran los valores
# con nombre, y ahí el literal sí se escribe.
#
# Solo mira el texto NUEVO (el `content` de Write, el `new_string` de Edit o de
# cada edición de MultiEdit), no el fichero entero: avisa de lo que se acaba de
# escribir, no de lo que ya estaba.
#
# Avisa con exit 0 y un JSON: `systemMessage` lo ve la persona y
# `additionalContext` lo lee el agente. El fichero ya está escrito (es
# PostToolUse): el aviso pide corregirlo, no deshace nada.
#
# ESTO ES UNA RED, NO UN CANDADO. Lo que NO ve:
#   - Lo que se escribe por Bash (sed, heredoc, cp, un script, `npx shadcn add`):
#     solo engancha a Write, Edit y MultiEdit.
#   - Un color que no tiene forma de color: un estilo inline armado en una
#     variable, un nombre CSS (`color: red`), un valor que llega por props o de
#     la API, una imagen o un SVG con su propio relleno.
#   - Un color que SÍ es token pero es el equivocado (bg-destructive para algo
#     que no es un error): eso es una decisión de diseño, no un patrón.
#   - Si una pieza nueva debía salir del catálogo en vez de dibujarse de cero:
#     eso lo dice la regla de CLAUDE.md, no un script.
# Y puede dar falsos positivos: un ancla `href="#add"` parece un hexadecimal.
set -uo pipefail

input=$(cat)

file=$(printf '%s' "$input" | jq -r '.tool_response.filePath // .tool_input.file_path // empty')
[ -n "$file" ] || exit 0

# Solo frontend/src/, y fuera index.css.
case "$file" in
  "$CLAUDE_PROJECT_DIR"/frontend/src/index.css) exit 0 ;;
  "$CLAUDE_PROJECT_DIR"/frontend/src/*) ;;
  *) exit 0 ;;
esac

# Solo ficheros donde se escriben estilos.
case "$file" in
  *.ts | *.tsx | *.js | *.jsx | *.css | *.html) ;;
  *) exit 0 ;;
esac

nuevo=$(printf '%s' "$input" | jq -r '
  [ .tool_input.content?, .tool_input.new_string?, (.tool_input.edits[]?.new_string?) ]
  | map(select(. != null)) | join("\n")')
[ -n "$nuevo" ] || exit 0

paleta='slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
patron="#[0-9a-fA-F]{3,8}\\b|\\b[a-z-]+-($paleta)-[0-9]{2,3}\\b|\\b(bg|text|border|ring|fill|stroke|outline|shadow|divide|from|to|via|decoration|caret|accent)-(black|white)\\b|\\b(rgba?|hsla?|oklch)\\([^)]*\\)"

hallados=$(printf '%s' "$nuevo" | grep -oE "$patron" | sort -u | awk 'NR > 1 { printf " · " } { printf "%s", $0 }')
[ -n "$hallados" ] || exit 0

ruta=${file#"$CLAUDE_PROJECT_DIR"/}
aviso="Color a pelo en $ruta: $hallados. Usa un valor con nombre de frontend/src/index.css (bg-primary, text-muted-foreground, bg-destructive...). Si el valor no existe, se declara primero como token en index.css y luego se usa por su nombre."

jq -n --arg aviso "$aviso" '{
  systemMessage: ("⚠️ " + $aviso),
  hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $aviso }
}'
exit 0
