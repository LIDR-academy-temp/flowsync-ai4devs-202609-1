#!/usr/bin/env bash
# Hook PreToolUse (matcher Bash): impide que un secreto, el correo de una persona
# o un fichero .env entren al repositorio en un commit.
#
# Solo actúa si el comando contiene `git commit`. Mira las líneas AÑADIDAS del diff
# preparado; si el mismo comando hace `git add` (o `git commit -a`), mira también
# los cambios sin preparar y, con `git add`, los ficheros nuevos sin seguimiento.
#
# Tres reglas, y solo estas:
#   1. clave-reconocible : clave o token con forma conocida (AWS, Anthropic, GitHub,
#                          Google, Slack, clave privada, línea APP_KEY con valor)
#   2. correo-ajeno      : correo cuyo dominio no es example.com/.org/.net ni github.com
#   3. fichero-env       : un fichero llamado exactamente .env (los .env.example no)
#
# Si encuentra algo: exit 2, motivo por stderr y una línea en el registro, SIN el valor.
# Si no: exit 0 sin escribir nada.
#
# Los patrones de la regla 1 se construyen concatenando trozos ('sk-an''t-') para que
# este mismo fichero no se bloquee a sí mismo al commitearse.

set -uo pipefail

entrada=$(cat)
comando=$(printf '%s' "$entrada" | jq -r '.tool_input.command // empty') || exit 0

# Cualquier comando que no contenga `git commit`: fuera, sin decir nada.
printf '%s' "$comando" | grep -qE 'git[[:space:]]+commit' || exit 0

cd "${CLAUDE_PROJECT_DIR:-$PWD}" || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

registro="docs/seguridad/registro-de-bloqueos.md"

# ¿Hay que mirar también lo que todavía no está en el índice?
hace_add=0
printf '%s' "$comando" | grep -qE 'git[[:space:]]+add' && hace_add=1
hace_commit_a=0
printf '%s' "$comando" | grep -qE 'git[[:space:]]+commit[^;&|]*[[:space:]](-[a-zA-Z]*a[a-zA-Z]*|--all)([[:space:]]|$)' && hace_commit_a=1

# --- Qué ficheros y qué líneas añadidas entran ---------------------------------
declare -A lineas   # fichero -> líneas añadidas (separadas por salto de línea)
declare -A nombres  # fichero -> 1 (para la regla 3)

anotar() { # $1 fichero, $2 texto de líneas añadidas
  nombres["$1"]=1
  lineas["$1"]+="$2"$'\n'
}

while IFS= read -r -d '' f; do
  anotar "$f" "$(git diff --cached -U0 -- "$f" | grep -E '^\+' | grep -vE '^\+\+\+ ')"
done < <(git diff --cached --name-only --diff-filter=ACMR -z)

if [ "$hace_add" -eq 1 ] || [ "$hace_commit_a" -eq 1 ]; then
  while IFS= read -r -d '' f; do
    anotar "$f" "$(git diff -U0 -- "$f" | grep -E '^\+' | grep -vE '^\+\+\+ ')"
  done < <(git diff --name-only --diff-filter=ACMR -z)
fi

if [ "$hace_add" -eq 1 ]; then
  while IFS= read -r -d '' f; do
    if [ -f "$f" ] && grep -qI . "$f" 2>/dev/null; then
      anotar "$f" "$(sed 's/^/+/' "$f")"
    else
      anotar "$f" ""
    fi
  done < <(git ls-files --others --exclude-standard -z)
fi

# --- Reglas --------------------------------------------------------------------
clave_re='AKIA[0-9A-Z]{16}'
clave_re+='|sk-an''t-'
clave_re+='|gh''p_|github''_pat_'
clave_re+='|AIza[0-9A-Za-z_-]{35}'
clave_re+='|xox[bpa]-'
clave_re+='|-----BEGIN [A-Z ]*PRIV''ATE KEY-----'
clave_re+='|(^|[^A-Za-z0-9_])APP_''KEY=[^[:space:]]+'

correo_re='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'

hallazgos=() # "regla<TAB>fichero"

for f in "${!nombres[@]}"; do
  texto="${lineas[$f]:-}"

  # Regla 3: fichero .env (nombre exacto, en cualquier carpeta)
  [ "$(basename -- "$f")" = ".env" ] && hallazgos+=("fichero-env"$'\t'"$f")

  [ -z "$texto" ] && continue

  # Regla 1: clave con forma reconocible
  printf '%s\n' "$texto" | grep -qE -e "$clave_re" && hallazgos+=("clave-reconocible"$'\t'"$f")

  # Regla 2: correo con dominio no permitido (se compara el dominio, nunca se guarda)
  while IFS= read -r dominio; do
    case "${dominio,,}" in
      example.com | example.org | example.net | github.com) ;;
      *) hallazgos+=("correo-ajeno"$'\t'"$f"); break ;;
    esac
  done < <(printf '%s\n' "$texto" | grep -oE "$correo_re" | sed 's/.*@//')
done

[ "${#hallazgos[@]}" -eq 0 ] && exit 0

# --- Bloqueo -------------------------------------------------------------------
mkdir -p "$(dirname "$registro")"
[ -f "$registro" ] || printf '%s\n' '# Registro de bloqueos del hook datos-que-no-salen' > "$registro"
ahora=$(date -u +%Y-%m-%dT%H:%M:%SZ)

echo "BLOQUEADO por el hook datos-que-no-salen: el commit no se hace." >&2
while IFS=$'\t' read -r regla fichero; do
  echo "- regla '$regla' en $fichero: sustituye el dato por uno inventado (correo en example.com, clave de mentira) o saca el .env del índice, y vuelve a intentarlo." >&2
  printf '%s BLOQUEADO %s %s\n' "$ahora" "$regla" "$fichero" >> "$registro"
done < <(printf '%s\n' "${hallazgos[@]}" | sort -u)
echo "No desactives el hook ni reescribas el comando para esquivarlo. El registro ($registro) se commitea con el resto del cambio." >&2
exit 2
