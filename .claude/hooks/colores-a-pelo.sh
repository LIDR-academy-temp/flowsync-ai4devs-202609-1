#!/usr/bin/env bash
# PostToolUse (Write|Edit): AVISA, no bloquea (siempre sale con 0), cuando el texto
# que Claude acaba de escribir en frontend/src/ trae un color a pelo: un
# hexadecimal (#1D4ED8), una función de color (rgb(), oklch()...) o una clase de
# paleta cruda de Tailwind (bg-blue-600, text-white...).
#
# El aviso es una fila en docs/interfaz/colores-a-pelo.md con fecha y hora, fichero
# y valor. Solo se examina lo que se acaba de escribir (`content` o `new_string`),
# no el fichero entero: así lo que ya había de antes no se vuelve a anotar en cada
# edición. frontend/src/index.css queda fuera: es el sitio donde los colores
# se declaran, como tokens.
set -uo pipefail

entrada=$(cat)

f=$(printf '%s' "$entrada" | jq -r '.tool_response.filePath // .tool_input.file_path // empty' 2>/dev/null)
[ -n "$f" ] || exit 0
f=${f//\\//}

case "$f" in
  */frontend/src/index.css | frontend/src/index.css) exit 0 ;;
  */frontend/src/* | frontend/src/*) ;;
  *) exit 0 ;;
esac
rel="frontend/src/${f##*frontend/src/}"

texto=$(printf '%s' "$entrada" | jq -r '.tool_input.content // .tool_input.new_string // empty' 2>/dev/null)
[ -n "$texto" ] || exit 0

re_hex='(^|[^&A-Za-z0-9_#])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})($|[^0-9A-Za-z_-])'
re_func='\b(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([^)]*\)'
re_clase='\b(bg|text|border|ring|fill|stroke|from|via|to|outline|divide|shadow|accent|caret|decoration|placeholder)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(-[0-9]{2,3})?\b'

valores=$(
  {
    printf '%s\n' "$texto" | grep -oE "$re_hex" | sed -E 's/^[^#]*(#[0-9a-fA-F]+).*$/\1/'
    printf '%s\n' "$texto" | grep -oE "$re_func"
    printf '%s\n' "$texto" | grep -oE "$re_clase"
  } | sort -u
)
[ -n "$valores" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-}"
[ -n "$root" ] || root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
registro="$root/docs/interfaz/colores-a-pelo.md"
mkdir -p "$(dirname "$registro")"

if [ ! -f "$registro" ]; then
  cat >"$registro" <<'EOF'
# Colores a pelo en la interfaz

Registro automático del hook `.claude/hooks/colores-a-pelo.sh`. Avisa, no bloquea:
cada fila es un color escrito directamente en `frontend/src/` en vez de usar un
token de `frontend/src/index.css` (`bg-primary`, `text-muted-foreground`...).
`frontend/src/index.css` no se examina: es el sitio donde los colores se declaran.

| Fecha y hora | Archivo | Valor |
|---|---|---|
EOF
fi

ahora=$(date '+%Y-%m-%d %H:%M:%S')
lista=""
while IFS= read -r v; do
  printf '| %s | %s | `%s` |\n' "$ahora" "$rel" "$v" >>"$registro"
  lista+="${lista:+, }$v"
done <<<"$valores"

aviso="Color a pelo en $rel: $lista. Usa los tokens de frontend/src/index.css (bg-primary, text-muted-foreground...). Anotado en docs/interfaz/colores-a-pelo.md."
jq -n --arg m "$aviso" '{hookSpecificOutput:{hookEventName:"PostToolUse",additionalContext:$m}}'
exit 0
