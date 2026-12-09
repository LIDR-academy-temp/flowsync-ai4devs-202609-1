#!/usr/bin/env bash
# PostToolUse (Write|Edit|MultiEdit): AVISA —nunca bloquea— cuando un cambio en
# frontend/src/ introduce colores a pelo en vez de los tokens semánticos que
# declara frontend/src/index.css:
#   - hexadecimales: #fff, #3b82f6, #3b82f680 (también dentro de bg-[#...])
#   - paleta cruda de Tailwind: bg-blue-600, text-white, hover:border-zinc-200/50...
#   - funciones de color con valores literales: rgb(), rgba(), hsl(), hsla(),
#     hwb(), lab(), lch(), oklab(), oklch() (también dentro de bg-[oklch(...)])
# Excluye frontend/src/index.css: es donde se declaran los valores de los tokens.
# Las referencias a tokens (bg-primary, text-muted-foreground, var(--border),
# rgb(var(--x))) no casan con ningún patrón y no avisan.
#
# Solo avisa de lo que el cambio AÑADE: mira el texto que escribe la
# herramienta (new_string de Edit, content de Write), no el archivo entero, y
# le resta como multiconjunto los colores que ya había (old_string de Edit; la
# versión de HEAD para Write). Así un Edit que arrastra una línea con un color
# preexistente no lo vuelve a señalar.
#
# Cómo avisa: sale siempre con 0 e imprime JSON con `systemMessage` (lo ve la
# persona) y `hookSpecificOutput.additionalContext` (lo lee Claude). No usa
# `decision: block` ni exit 2. Si algo falla por dentro, calla y sale con 0.
#
# ESTO ES UNA RED, NO UN CANDADO. Lo que NO ve:
#   - Colores escritos por Bash (sed, cat >, scripts) o fuera de Claude Code.
#   - Colores con nombre de CSS (`color: red`, `style={{ color: 'white' }}`) y
#     variables CSS que no son tokens (`var(--mi-azul)`).
#   - Clases armadas en tiempo de ejecución (`bg-${color}-600`).
#   - Distingue poco el contexto: un hex en un comentario o un `href="#bad"`
#     también avisa.
#   - En un Write sobre un archivo con cambios sin commitear, compara con HEAD:
#     puede repetir avisos de colores añadidos antes en la misma sesión.

input=$(cat)

main() {
  command -v jq >/dev/null 2>&1 || return 0

  local tool path root rel nuevo base hallazgos tokens msg
  tool=$(printf '%s' "$input" | jq -r '.tool_name // empty')
  path=$(printf '%s' "$input" | jq -r '.tool_input.file_path // empty')
  [ -n "$path" ] || return 0

  root="${CLAUDE_PROJECT_DIR:-}"
  if [ -z "$root" ]; then
    root=$(cd "$(printf '%s' "$input" | jq -r '.cwd // "."')" 2>/dev/null && git rev-parse --show-toplevel 2>/dev/null) || return 0
  fi
  rel="${path#"$root"/}"

  case "$rel" in
    frontend/src/index.css) return 0 ;;
    frontend/src/*) ;;
    *) return 0 ;;
  esac

  case "$tool" in
    Write)
      nuevo=$(printf '%s' "$input" | jq -r '.tool_input.content // empty')
      base=$(git -C "$root" show "HEAD:$rel" 2>/dev/null)
      ;;
    Edit)
      nuevo=$(printf '%s' "$input" | jq -r '.tool_input.new_string // empty')
      base=$(printf '%s' "$input" | jq -r '.tool_input.old_string // empty')
      ;;
    MultiEdit)
      nuevo=$(printf '%s' "$input" | jq -r '[.tool_input.edits[]?.new_string // empty] | join("\n")')
      base=$(printf '%s' "$input" | jq -r '[.tool_input.edits[]?.old_string // empty] | join("\n")')
      ;;
    *) return 0 ;;
  esac
  [ -n "$nuevo" ] || return 0

  # FILENAME y no NR == FNR: con la base vacía (lo normal), NR == FNR también
  # sería cierto en el segundo archivo y no saldría nada.
  hallazgos=$(awk 'FILENAME == ARGV[1] { c[$0]++; next } { if (c[$0] > 0) c[$0]--; else if (!visto[$0]++) print }' \
    <(printf '%s\n' "$base" | colores) <(printf '%s\n' "$nuevo" | colores))
  [ -n "$hallazgos" ] || return 0

  tokens=$(sed -nE 's/^[[:space:]]*--color-([a-z-]+):.*/\1/p' "$root/frontend/src/index.css" 2>/dev/null \
    | paste -sd, - | sed 's/,/, /g')

  msg="Aviso de sin-colores-a-pelo.sh: $rel introduce colores a pelo:"
  while IFS= read -r h; do
    msg+=$'\n'"  - $h"
  done <<<"$hallazgos"
  msg+=$'\n'"Usa los tokens semánticos de frontend/src/index.css (bg-primary, text-muted-foreground, border-border, text-destructive…)."
  [ -n "$tokens" ] && msg+=$'\n'"Tokens disponibles: $tokens."
  msg+=$'\n'"Si ninguno encaja, declara el token en index.css (:root y .dark) en vez de escribir el color en el componente. Es un aviso: el cambio ya está hecho y no se ha bloqueado."

  jq -n --arg m "$msg" '{
    systemMessage: $m,
    hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: $m }
  }'
}

# Lee texto por la entrada y saca un color por línea (con repeticiones).
colores() {
  local texto doble paleta prefijo
  texto=$(cat)
  # Duplica cada separador para que dos coincidencias seguidas («#fff #000»)
  # no compartan el carácter de frontera que grep -o se come.
  doble=$(printf '%s\n' "$texto" | sed -E 's/([^[:alnum:]_#-])/\1\1/g')

  # Hexadecimales de 3, 4, 6 u 8 cifras. Sin `&` delante, para no confundir
  # entidades HTML como &#123;.
  printf '%s\n' "$doble" \
    | grep -oE '(^|[^&[:alnum:]_])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})([^[:alnum:]_-]|$)' \
    | sed -E 's/^[^#]//; s/[^0-9a-fA-F]$//'

  # Paleta cruda de Tailwind (incluye white y black).
  prefijo='(bg|text|border|border-[xytrblse]|ring|ring-offset|inset-ring|outline|divide|fill|stroke|from|via|to|shadow|inset-shadow|drop-shadow|text-shadow|accent|caret|decoration|placeholder)'
  paleta='(white|black|(slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950))'
  printf '%s\n' "$doble" \
    | grep -oE "(^|[^[:alnum:]_-])${prefijo}-${paleta}([^[:alnum:]_-]|$)" \
    | sed -E 's/^[^[:alpha:]]//; s/[^[:alnum:]]$//'

  # Funciones de color con argumentos literales. `[^()]*` deja fuera las que
  # anidan otra función, como rgb(var(--token)).
  printf '%s\n' "$texto" \
    | grep -oE '(^|[^[:alnum:]_-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([^()]*\)' \
    | sed -E 's/^[^[:alpha:]]//'
}

( main ) 2>/dev/null
exit 0
